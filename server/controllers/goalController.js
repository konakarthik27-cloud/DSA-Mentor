const pool = require("../config/db");

// CREATE OR UPDATE GOAL
async function createGoal(req, res) {

    const { targetRating, targetSolved, deadline } = req.body;

    const userId = req.user.id;

    try {

        const existingGoal = await pool.query(
            "SELECT * FROM goals WHERE user_id = $1",
            [userId]
        );

        if (existingGoal.rows.length > 0) {

            await pool.query(
                `UPDATE goals
                 SET target_rating = $1,
                     target_solved = $2,
                     deadline = $3,
                     status = 'Active'
                 WHERE user_id = $4`,
                [
                    targetRating,
                    targetSolved,
                    deadline,
                    userId
                ]
            );

            return res.json({
                success: true,
                message: "Goal Updated Successfully"
            });

        }

        await pool.query(
            `INSERT INTO goals
            (user_id, target_rating, target_solved, deadline)
            VALUES ($1, $2, $3, $4)`,
            [
                userId,
                targetRating,
                targetSolved,
                deadline
            ]
        );

        res.json({
            success: true,
            message: "Goal Saved Successfully"
        });

    } catch (err) {

        console.error(err);

        res.status(500).json({
            success: false,
            message: "Server Error"
        });

    }

}

// GET CURRENT GOAL
async function getGoal(req, res) {

    const userId = req.user.id;

    try {

        const result = await pool.query(
            `SELECT *
             FROM goals
             WHERE user_id = $1
             ORDER BY created_at DESC
             LIMIT 1`,
            [userId]
        );

        if (result.rows.length === 0) {
            return res.json({
                success: true,
                goal: null
            });
        }

        res.json({
            success: true,
            goal: result.rows[0]
        });

    } catch (err) {

        console.error(err);

        res.status(500).json({
            success: false,
            message: "Server Error"
        });

    }

}

module.exports = {
    createGoal,
    getGoal
};