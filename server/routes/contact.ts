import { Request, Response } from 'express';
import nodemailer from 'nodemailer';

// Configuration SMTP Gmail
const createTransporter = () => {
  return nodemailer.createTransporter({
    service: 'gmail',
    auth: {
      user: process.env.GMAIL_USER, // Votre email Gmail
      pass: process.env.GMAIL_APP_PASSWORD, // Mot de passe d'application Gmail
    },
  });
};

// Interface pour les données du formulaire
interface ContactFormData {
  name: string;
  email: string;
  company?: string;
  phone?: string;
  service: string;
  budget?: string;
  timeline?: string;
  message: string;
}

export async function handleContactForm(req: Request, res: Response) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const formData: ContactFormData = req.body;

    // Validation des champs requis
    if (!formData.name || !formData.email || !formData.service || !formData.message) {
      return res.status(400).json({ 
        error: 'Champs requis manquants: nom, email, service et message sont obligatoires' 
      });
    }

    // Validation email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      return res.status(400).json({ error: 'Format d\'email invalide' });
    }

    const transporter = createTransporter();

    // Email de notification pour ICHTUS IT
    const adminEmailOptions = {
      from: process.env.GMAIL_USER,
      to: 'contact@ichtus-it.com', // Email de réception des demandes
      subject: `Nouvelle demande de contact - ${formData.service}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f8f9fa; border-radius: 10px;">
          <div style="background: linear-gradient(135deg, #10b981, #06b6d4); padding: 30px; border-radius: 10px 10px 0 0; text-align: center;">
            <h1 style="color: white; margin: 0; font-size: 28px;">Nouvelle demande de contact</h1>
          </div>
          
          <div style="background: white; padding: 30px; border-radius: 0 0 10px 10px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
            <h2 style="color: #374151; margin-bottom: 20px; border-bottom: 2px solid #e5e7eb; padding-bottom: 10px;">
              Informations du contact
            </h2>
            
            <div style="margin-bottom: 20px;">
              <table style="width: 100%; border-collapse: collapse;">
                <tr>
                  <td style="padding: 10px; font-weight: bold; color: #6b7280; width: 150px;">Nom:</td>
                  <td style="padding: 10px; color: #374151;">${formData.name}</td>
                </tr>
                <tr style="background-color: #f9fafb;">
                  <td style="padding: 10px; font-weight: bold; color: #6b7280;">Email:</td>
                  <td style="padding: 10px; color: #374151;">${formData.email}</td>
                </tr>
                ${formData.company ? `
                <tr>
                  <td style="padding: 10px; font-weight: bold; color: #6b7280;">Entreprise:</td>
                  <td style="padding: 10px; color: #374151;">${formData.company}</td>
                </tr>
                ` : ''}
                ${formData.phone ? `
                <tr style="background-color: #f9fafb;">
                  <td style="padding: 10px; font-weight: bold; color: #6b7280;">Téléphone:</td>
                  <td style="padding: 10px; color: #374151;">${formData.phone}</td>
                </tr>
                ` : ''}
                <tr>
                  <td style="padding: 10px; font-weight: bold; color: #6b7280;">Service:</td>
                  <td style="padding: 10px; color: #374151;">${formData.service}</td>
                </tr>
                ${formData.budget ? `
                <tr style="background-color: #f9fafb;">
                  <td style="padding: 10px; font-weight: bold; color: #6b7280;">Budget:</td>
                  <td style="padding: 10px; color: #374151;">${formData.budget}</td>
                </tr>
                ` : ''}
                ${formData.timeline ? `
                <tr>
                  <td style="padding: 10px; font-weight: bold; color: #6b7280;">Délai:</td>
                  <td style="padding: 10px; color: #374151;">${formData.timeline}</td>
                </tr>
                ` : ''}
              </table>
            </div>
            
            <h3 style="color: #374151; margin-bottom: 15px; border-bottom: 1px solid #e5e7eb; padding-bottom: 5px;">
              Message:
            </h3>
            <div style="background-color: #f9fafb; padding: 20px; border-radius: 8px; border-left: 4px solid #10b981;">
              <p style="margin: 0; line-height: 1.6; color: #374151;">${formData.message.replace(/\n/g, '<br>')}</p>
            </div>
            
            <div style="margin-top: 30px; text-align: center;">
              <a href="mailto:${formData.email}" style="background: linear-gradient(135deg, #10b981, #06b6d4); color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: bold;">
                Répondre au client
              </a>
            </div>
          </div>
          
          <div style="text-align: center; margin-top: 20px; color: #6b7280; font-size: 14px;">
            <p>ICHTUS IT - Votre partenaire technologique</p>
          </div>
        </div>
      `,
    };

    // Email de confirmation pour le client
    const clientEmailOptions = {
      from: process.env.GMAIL_USER,
      to: formData.email,
      subject: 'Confirmation de réception - ICHTUS IT',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f8f9fa; border-radius: 10px;">
          <div style="background: linear-gradient(135deg, #10b981, #06b6d4); padding: 30px; border-radius: 10px 10px 0 0; text-align: center;">
            <h1 style="color: white; margin: 0; font-size: 28px;">Merci pour votre message !</h1>
          </div>
          
          <div style="background: white; padding: 30px; border-radius: 0 0 10px 10px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
            <p style="color: #374151; font-size: 16px; line-height: 1.6;">
              Bonjour <strong>${formData.name}</strong>,
            </p>
            
            <p style="color: #374151; font-size: 16px; line-height: 1.6;">
              Nous avons bien reçu votre demande concernant <strong>${formData.service}</strong> et nous vous remercions de l'intérêt que vous portez à ICHTUS IT.
            </p>
            
            <div style="background-color: #ecfdf5; border: 1px solid #a7f3d0; border-radius: 8px; padding: 20px; margin: 20px 0;">
              <p style="color: #065f46; margin: 0; font-weight: bold;">✅ Votre message a été reçu avec succès</p>
              <p style="color: #065f46; margin: 10px 0 0 0; font-size: 14px;">Notre équipe vous répondra sous 24 heures maximum.</p>
            </div>
            
            <p style="color: #374151; font-size: 16px; line-height: 1.6;">
              En attendant, n'hésitez pas à consulter nos <a href="https://ichtus-it.com/portfolio" style="color: #10b981; text-decoration: none;">réalisations</a> 
              ou à nous suivre sur nos réseaux sociaux pour découvrir nos dernières actualités.
            </p>
            
            <div style="background-color: #f3f4f6; border-radius: 8px; padding: 20px; margin: 20px 0;">
              <h3 style="color: #374151; margin-top: 0;">Prochaines étapes :</h3>
              <ul style="color: #6b7280; padding-left: 20px;">
                <li>Analyse de votre demande par notre équipe</li>
                <li>Préparation d'une proposition personnalisée</li>
                <li>Planification d'un appel de découverte (si nécessaire)</li>
                <li>Présentation de notre recommandation</li>
              </ul>
            </div>
            
            <div style="text-align: center; margin-top: 30px;">
              <p style="color: #6b7280; margin-bottom: 15px;">Besoin de nous joindre rapidement ?</p>
              <a href="tel:+33662110445" style="background: linear-gradient(135deg, #10b981, #06b6d4); color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: bold; margin-right: 10px;">
                📞 Nous appeler
              </a>
              <a href="mailto:contact@ichtus-it.com" style="background: linear-gradient(135deg, #6366f1, #8b5cf6); color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: bold;">
                ✉️ Nous écrire
              </a>
            </div>
          </div>
          
          <div style="text-align: center; margin-top: 20px; color: #6b7280; font-size: 14px;">
            <p>ICHTUS IT - Transformons vos idées en réalité digitale</p>
            <p>📍 Antananarivo, Madagascar | 📞 +261 34 12 345 67 | 📧 contact@ichtus-it.com</p>
          </div>
        </div>
      `,
    };

    // Envoi des emails
    await Promise.all([
      transporter.sendMail(adminEmailOptions),
      transporter.sendMail(clientEmailOptions),
    ]);

    res.status(200).json({ 
      success: true, 
      message: 'Votre message a été envoyé avec succès. Nous vous répondrons sous 24h.' 
    });

  } catch (error) {
    console.error('Erreur envoi email:', error);
    res.status(500).json({ 
      error: 'Erreur lors de l\'envoi du message. Veuillez réessayer ou nous contacter directement.' 
    });
  }
}
