import { ContactFormValues } from "../schemas/contact";

/**
 * Sends the contact form data to the API
 * @param formData The contact form data
 * @returns A promise that resolves to the API response
 */
export async function sendContactForm(formData: ContactFormValues) {
  try {
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to send message");
    }

    return data;
  } catch (error) {
    console.error("Error sending contact form:", error);
    throw error;
  }
}
