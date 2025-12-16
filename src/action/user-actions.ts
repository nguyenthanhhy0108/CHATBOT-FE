"use server";

import to from "await-to-js";
import { cookies } from "next/headers";

type UserDetails = {
    id: number;
    username: string;
    email: string;
};

export async function getUserDetails(): Promise<UserDetails> {
    const cookieStore = await cookies();
    const cookieHeader = cookieStore.toString();

    const [err, res] = await to(
        fetch(`${process.env.NEXT_PUBLIC_API_URL}/me`, {
            headers: {
                Cookie: cookieHeader
            }
        })
    );

    if (err || !res || !res.ok) {
        throw new Error("Failed to fetch user details");
    }

    const [jsonErr, result] = await to(res.json());

    if (jsonErr) {
        throw new Error("Invalid response body");
    }

    cookieStore.set("user-id", String(result.id), {
        httpOnly: true,
        sameSite: "lax",
        path: "/"
    });

    return result;
}
