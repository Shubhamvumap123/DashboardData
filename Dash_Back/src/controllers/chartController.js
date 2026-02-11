
const express = require("express")
const Chart = require("../models/DataModel")
const router = express.Router()

router.get("/",async(req,res)=>{

    try {
        const { page = 1, limit = 50, country, topic, sector, region } = req.query;

        const query = {};
        if (country) query.country = country;
        if (topic) query.topic = topic;
        if (sector) query.sector = sector;
        if (region) query.region = region;

        // Basic validation for pagination
        const pageNum = Math.max(1, parseInt(page));
        const limitNum = Math.max(1, Math.min(500, parseInt(limit))); // Cap limit at 500

        const total = await Chart.countDocuments(query);
        const Chartmodule = await Chart.find(query)
            .limit(limitNum)
            .skip((pageNum - 1) * limitNum);

        return res.status(200).json({
            success: true,
            Chartmodule,
            pagination: {
                total,
                page: pageNum,
                limit: limitNum,
                pages: Math.ceil(total / limitNum)
            }
        });
     

    } catch (error) {
        return res.status(500).send({message:error.message})
    }

})

module.exports = router
