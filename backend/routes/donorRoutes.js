
const express = require('express');

const Donor = require('../models/Donor');
const { optionalAuth } = require('../middleware/auth');

const router = express.Router();

const COMPATIBLE_GROUPS = {
    'O-': ['O-'],

    'O+': ['O-', 'O+'],

    'A-': ['O-', 'A-'],

    'A+': ['O-', 'O+', 'A-', 'A+'],

    'B-': ['O-', 'B-'],

    'B+': ['O-', 'O+', 'B-', 'B+'],

    'AB-': ['O-', 'A-', 'B-', 'AB-'],

    'AB+': [
        'O-', 'O+', 'A-', 'A+',
        'B-', 'B+', 'AB-', 'AB+'
    ]
};

// Escape user input before using it in a regular expression.
const escapeRegex = value =>
    value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// SEARCH AVAILABLE DONORS
router.get('/donors', optionalAuth, async (req, res) => {
    try {
        const { group, city, compatible } = req.query;

        if (!COMPATIBLE_GROUPS[group]) {
            return res.status(400).json({
                error: 'Please select a valid blood group.'
            });
        }

        if (typeof city !== 'undefined' && typeof city !== 'string') {
            return res.status(400).json({
                error: 'Invalid city.'
            });
        }

        const groups = compatible === '1'
            ? COMPATIBLE_GROUPS[group]
            : [group];

        const query = {
            blood_group: { $in: groups },
            available: true,
            consent: true
        };

        if (city && city.trim()) {
            query.city = {
                $regex: escapeRegex(city.trim()),
                $options: 'i'
            };
        }

        const donors = await Donor.find(query)
            .select('name city blood_group phone share_phone')
            .sort({ createdAt: -1 })
            .limit(100)
            .lean();

        const results = donors.map(donor => ({
            name: donor.name,
            city: donor.city,
            blood_group: donor.blood_group,

            phone: req.user && donor.share_phone
                ? donor.phone
                : null
        }));

        res.json(results);

    } catch (error) {
        console.error('Donor search error:', error);

        res.status(500).json({
            error: 'Unable to search donors.'
        });
    }
});

module.exports = router;
