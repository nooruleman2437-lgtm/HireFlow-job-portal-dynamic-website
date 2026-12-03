const express = require("express");

const router = express.Router();

const Job = require("../model/Job");


// =================================
// GET ALL JOBS
// =================================

router.get("/", async (req, res) => {

    try {

        const jobs = await Job.find().sort({
            createdAt: -1
        });

        res.status(200).json({

            success: true,
            message: "Jobs fetched successfully",
            count: jobs.length,
            data: jobs

        });

    } catch (error) {

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

});


// =================================
// ADD NEW JOB
// =================================

router.post("/", async (req, res) => {

    try {

        const newJob = new Job(req.body);

        const savedJob = await newJob.save();

        res.status(201).json({

            success: true,
            message: "Job added successfully!",
            data: savedJob

        });

    } catch (error) {

        res.status(400).json({

            success: false,
            message: "Unable to add job",
            error: error.message

        });

    }

});


// =================================
// GET SINGLE JOB
// =================================

router.get("/:id", async (req, res) => {

    try {

        const job = await Job.findById(req.params.id);

        if (!job) {

            return res.status(404).json({

                success: false,
                message: "Job not found"

            });

        }

        res.status(200).json({

            success: true,
            data: job

        });

    } catch (error) {

        res.status(400).json({

            success: false,
            message: "Invalid job ID"

        });

    }

});


// =================================
// UPDATE JOB
// =================================

router.put("/:id", async (req, res) => {

    try {

        const updatedJob = await Job.findByIdAndUpdate(

            req.params.id,

            req.body,

            {
                new: true,
                runValidators: true
            }

        );

        if (!updatedJob) {

            return res.status(404).json({

                success: false,
                message: "Job not found"

            });

        }

        res.status(200).json({

            success: true,
            message: "Job updated successfully!",
            data: updatedJob

        });

    } catch (error) {

        res.status(400).json({

            success: false,
            message: error.message

        });

    }

});


// =================================
// DELETE JOB
// =================================

router.delete("/:id", async (req, res) => {

    try {

        const deletedJob = await Job.findByIdAndDelete(
            req.params.id
        );

        if (!deletedJob) {

            return res.status(404).json({

                success: false,
                message: "Job not found"

            });

        }

        res.status(200).json({

            success: true,
            message: "Job deleted successfully!"

        });

    } catch (error) {

        res.status(400).json({

            success: false,
            message: error.message

        });

    }

});


module.exports = router;