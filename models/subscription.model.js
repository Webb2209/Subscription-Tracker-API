import mongoose from "mongoose";

const subscriptionSchema = new mongoose.Schema({
    name: { type: String, trim: true, required: [true, 'Subscription name is required'], minLength: 2, maxlength: 100 },
    price: { type: Number, required: true, min: [0, 'Price must be greater than 0'], default: 'free' },
    currency: { type: String, enum: ['USD', 'EUR', 'GBP'], default: 'USD' },
    frequency: { type: String, enum: ['monthly', 'yearly'], default: 'monthly' },
    category: { type:String, required: true, enum: ['entertainment', 'sports', 'education', 'health', 'finance', 'news', 'lifestyle', 'other'] },
    paymentMethod: { type: String, required: true,trim: true, enum: ['credit_card', 'debit_card', 'paypal', 'bank_transfer', 'crypto', 'mpesa','other'] },
    status: { type: String, enum: ['active', 'inactive', 'canceled', 'expired'], default: 'active' },
    startDate: {
        type: Date,
        required: true,
        validate: {
            validator: (value) => {
                return value <= new Date();
            },
            message: 'Start date cannot be in the future'
        }
    },
    renewalDate: {
        type: Date,
        validate: {
            validator: function(value) {
                return value > this.startDate;
            },
            message: 'Renewal date must be after start date'
        }
    },
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },

}, { timestamps: true });

subscriptionSchema.pre('save', function(next) {
    if (!this.renewalDate) {
        const renewalPeriods = {
            daily: 1,
            weekly: 7,
            monthly: 30,
            yearly: 365
        };

        this.renewalDate = new Date(this.startDate);
        this.renewalDate.setDate(this.renewalDate.getDate() + renewalPeriods[this.frequency]);
    }

    //Auto-update status if renewal date has passed
    if (this.renewalDate < new Date()) {
        this.status = 'expired';
    }
    next();
})

const Subscription = mongoose.model('Subscription', subscriptionSchema);

export default Subscription;

