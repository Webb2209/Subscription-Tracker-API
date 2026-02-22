import dayjs from 'dayjs';
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
import Subscription from '../models/subscription.model.js';

const REMINDERS = [7, 5, 2, 1]; // days before renewal to send reminders

const { serve } = require('@upstash/workflow/express');

export const sendReminders = serve(async(context) => {
    // START OF ADDED LOGGING AND CHECKS
    console.log('Workflow function started.');
    const { subscriptionId } = context.requestPayload;
    console.log(`Received subscriptionId: ${subscriptionId}`);
    // END OF ADDED LOGGING AND CHECKS

    const subscription = await fetchSubscription(context, subscriptionId); 

    if (!subscription || subscription.status !== 'active') {
        // START OF ADDED LOGGING
        console.log(`Subscription with ID ${subscriptionId} not found or is not active.`);
        // END OF ADDED LOGGING
        return;
    }

    const renewalDate = dayjs(subscription.renewalDate);

    if (renewalDate.isBefore(dayjs())) {
        console.log(`Renewal date has passed for subscription ${subscription._id}. Stopping workflow.`);
        console.log(`Subscription ${subscription._id} is due to be renewed.`);
        return;
    }

    for (const daysBefore of REMINDERS) {
        const reminderDate = renewalDate.subtract(daysBefore, 'day');

        if (reminderDate.isAfter(dayjs())) {
            await sleepUntilReminder(context, `Reminder ${daysBefore} days before`, reminderDate);
            await triggerReminder(context, `Reminder ${daysBefore} days before`);
        }

    }
});

const fetchSubscription = async (context, subscriptionId) => {
    return await context.run('get subscription', async() => {
        return Subscription.findById(subscriptionId).populate('user', 'name email');
    });
};

const sleepUntilReminder = async (context, label, date) => {
    console.log(`Sleeping until ${label} reminder at ${date}`);
    await context.sleepUntil(label, date.toDate());
};

const triggerReminder = async (context, label) => {
    // Fixed: Missing closing parenthesis in context.run() call.
    return await context.run(label, () => {
        console.log(`Triggering ${label} reminder`);
    });
};
