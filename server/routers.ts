import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { notifyOwner } from "./_core/notification";
import { z } from "zod";

export const appRouter = router({
    // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  contact: router({
    submit: publicProcedure
      .input(z.object({
        name: z.string().min(1, "Name is required"),
        email: z.string().email("Valid email is required"),
        message: z.string().min(1, "Message is required"),
      }))
      .mutation(async ({ input }) => {
        try {
          // Send notification to owner - this is critical and must succeed
          const notificationResult = await notifyOwner({
            title: `New Contact Form Submission from ${input.name}`,
            content: `Name: ${input.name}\nEmail: ${input.email}\n\nMessage:\n${input.message}`,
          });
          
          // Ensure notification was actually delivered
          if (!notificationResult) {
            console.error('Failed to deliver notification to owner for submission from:', input.email);
            throw new Error('Failed to send message. Please try again.');
          }
          
          return {
            success: true,
            notified: notificationResult,
          };
        } catch (error) {
          console.error('Failed to process contact submission:', error);
          throw new Error('Failed to send message. Please try again.');
        }
      }),
  }),
});

export type AppRouter = typeof appRouter;
