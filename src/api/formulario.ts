import type { APIRoute } from "astro";
import { Resend } from "resend";

const resend = new Resend(import.meta.env.RESEND_API_KEY);

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
    try {
        const { name, email, message } = await request.json();

        if (!name || !email || !message) {
            return new Response(
                JSON.stringify({ error: "Completa todos los campos" }),
                { status: 400 }
            );
        }

        const { data, error } = await resend.emails.send({
            from: "Portafolio <onboarding@resend.dev>",
            to: [import.meta.env.CONTACT_EMAIL],
            replyTo: email,
            subject: `Nuevo mensaje de ${name}`,
            html: `
                <h2>Nuevo mensaje de contacto</h2>
                <p><strong>Nombre:</strong> ${name}</p>
                <p><strong>Correo:</strong> ${email}</p>
                <p><strong>Mensaje:</strong></p>
                <p>${message}</p>
            `
        });

        if (error) {
            return new Response(
                JSON.stringify({ error: "No se pudo enviar el correo" }),
                { status: 500 }
            );
        }

        return new Response(
            JSON.stringify({ success: true, data }),
            { status: 200 }
        );

    } catch {
        return new Response(
            JSON.stringify({ error: "Error interno del servidor" }),
            { status: 500 }
        );
    }
};