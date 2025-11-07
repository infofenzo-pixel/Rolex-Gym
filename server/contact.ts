import express from "express";
import { z } from "zod";
import { contactMessageSchema } from "@shared/schema";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    // Validate the request body using the schema
    const validatedData = contactMessageSchema.parse(req.body);
    
    // In a production environment, you would typically:
    // 1. Store the message in a database
    // 2. Send an email notification
    // 3. Maybe set up an automated response
    
    // For this demo, we'll just log the message and return a success response
    console.log("Contact form submission:", validatedData);
    
    return res.status(200).json({
      success: true,
      message: "Your message has been received. We'll get back to you soon!"
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({
        success: false,
        message: "Invalid form data",
        errors: error.errors
      });
    }
    
    console.error("Error processing contact form:", error);
    return res.status(500).json({
      success: false,
      message: "An error occurred while processing your request. Please try again later."
    });
  }
});

export const contactRoutes = router;
