import z from "zod";
export declare const signupInput: z.ZodObject<{
    username: z.ZodOptional<z.ZodString>;
    password: z.ZodString;
}, z.z.core.$strip>;
export type SignupInput = z.infer<typeof signupInput>;
export declare const signinInput: z.ZodObject<{
    username: z.ZodOptional<z.ZodString>;
    password: z.ZodString;
}, z.z.core.$strip>;
export type SigninInput = z.infer<typeof signinInput>;
export declare const createBlogInput: z.ZodObject<{
    title: z.ZodString;
    content: z.ZodString;
}, z.z.core.$strip>;
export type createBlogInput = z.infer<typeof createBlogInput>;
export declare const updateBlogInput: z.ZodObject<{
    title: z.ZodString;
    content: z.ZodString;
    id: z.ZodString;
}, z.z.core.$strip>;
export type updateBlogInput = z.infer<typeof updateBlogInput>;
//# sourceMappingURL=index.d.ts.map