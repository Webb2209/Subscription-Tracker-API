import { workflowClient } from '../config/upstash.js';
import Subscription from '../models/subscription.model.js';
import { SERVER_URL } from '../config/env.js';

export const createSubscription = async (req, res, next) => {
    try {
        // Separate renewalDate from the rest of the request body
        const { renewalDate, ...rest } = req.body;

        // The pre('save') hook will now handle the calculation,
        // so we just pass the rest of the data.
        const subscription = await Subscription.create({
            ...rest,
            user: req.user._id,
        });

        const { workflowRunId } = await workflowClient.trigger({
            url: `${SERVER_URL}/api/v1/workflows/subscription/reminder`,
            body: { subscriptionId: subscription._id },
            headers: {
                'Content-Type': 'application/json',
            },
            retries: 0,
        });

        res.status(201).json({ success: true, data: { subscription, workflowRunId } });
    } catch (e) {
        next(e);
    }
};

export const getUserSubscriptions = async (req, res, next) => {
    try {
        const subscriptions = await Subscription.find({
            user: req.user._id
        });

        res.status(200).json({ success: true, data: subscriptions });
    } catch (e) {
        next(e);
    }
};