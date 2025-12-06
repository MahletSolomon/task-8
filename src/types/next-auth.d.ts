import "next-auth";

declare module "next-auth" {
    interface User {
        id: string;
        email: string;
        name: string;
        accessToken: string;
    }

    interface Session {
        accessToken: string;
        user: {
            id: string;
            email: string;
            name: string;
        };
    }
}

declare module "next-auth/jwt" {
    interface JWT {
        accessToken: string;
        id: string;
    }
}
