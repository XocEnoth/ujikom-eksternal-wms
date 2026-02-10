import { sql } from "../lib/db.js";
import { registerSchema } from "../schemas/auth.schema.js";
import argon2, { argon2id } from "argon2";

export const getUsersData = async (req, res) => {
    try {
        const [users] = await sql.query(
            `SELECT
                id,
                username,
                email,
                role_code,
                date_created,
                created_by,
                date_updated,
                updated_by,
                record_status
            FROM
                users
            WHERE
                record_status = 1
            `,
        );
        return res.status(200).json({ users: users });
    } catch (error) {
        console.error("Error in getUsersData :\n\n", error);
        return res.status(500).json({ message: "Internal server error." });
    }
};

export const addUser = async (req, res) => {
    try {
        const {
            username,
            email,
            password,
            role_code,
            created_by,
            dataUserRole,
        } = req.body;

        if (dataUserRole !== "SADM") {
            return res.status(400).json({
                message: "Invalid input.",
            });
        }

        const parsing = registerSchema.safeParse({
            username,
            email,
            password,
            role_code,
            created_by,
        });

        if (!parsing.success) {
            return res.status(400).json({
                message: "Invalid input.",
            });
        }

        const parsedUsername = parsing?.data?.username;
        const parsedEmail = parsing?.data?.email;
        const parsedPassword = parsing?.data?.password;
        const parsedRoleCode = parsing?.data?.role_code;
        const parsedCreatedBy = parsing?.data?.created_by;

        const [existingUser] = await sql.query(
            `SELECT
                id
            FROM
                users
            WHERE
                username = ?
            OR
                email = ?
            AND
                record_status = 1
            LIMIT 1;`,
            [parsedUsername, parsedEmail],
        );
        if (existingUser.length > 0) {
            return res.status(400).json({
                message: "Username or email already exists.",
            });
        }

        const hashedPassword = await argon2.hash(parsedPassword, {
            type: argon2id,
            timeCost: 5,
            memoryCost: 2 ** 17,
            parallelism: 2,
        });

        await sql.query(
            `INSERT INTO
                users (
                    username,
                    email,
                    password,
                    role_code,
                    created_by,
                    record_status
                )
            VALUES
                (?, ?, ?, ?, ?, 1);`,
            [
                parsedUsername,
                parsedEmail,
                hashedPassword,
                parsedRoleCode,
                parsedCreatedBy,
            ],
        );

        return res.status(200).json({
            status: 200,
            message: "User added successfully.",
        });
    } catch (error) {
        console.error("Error in addUser :\n\n", error);
        return res.status(500).json({ message: "Internal server error." });
    }
};
