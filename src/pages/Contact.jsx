import { useState } from "react";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert("Thank you for your message! We'll get back to you soon.");
    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    });
  };

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const contactInfo = [
    {
      icon: <MapPin className="text-primary" />,
      title: "Address",
      content: "1234 Honey Creek Road\nMeadowbrook, VT 05753",
    },
    {
      icon: <Phone className="text-primary" />,
      title: "Phone",
      content: "(802) 555-HIVE (4483)",
    },
    {
      icon: <Mail className="text-primary" />,
      title: "Email",
      content: "hello@goldenhive.com",
    },
    {
      icon: <Clock className="text-primary" />,
      title: "Farm Visits",
      content: "By appointment only\nMon-Sat: 9AM - 5PM\nSunday: Closed",
    },
  ];

  const socialLinks = [
    { name: "Instagram", icon: "📷", color: "bg-pink-500" },
    { name: "Facebook", icon: "📘", color: "bg-blue-600" },
    { name: "YouTube", icon: "📺", color: "bg-red-600" },
    { name: "Twitter", icon: "🐦", color: "bg-blue-400" },
  ];

  return (
    <div data-testid="contact-page">
      <section className="py-20 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-16" data-testid="contact-header">
            <h1
              className="font-serif text-4xl sm:text-5xl font-bold text-foreground mb-6"
              data-testid="contact-title"
            >
              Get in Touch
            </h1>
            <p
              className="text-muted-foreground text-xl max-w-3xl mx-auto"
              data-testid="contact-description"
            >
              Have questions about our honey, beekeeping practices, or custom
              orders? We'd love to hear from you!
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <Card
              className="bg-background border-border"
              data-testid="contact-form-card"
            >
              <CardContent className="p-8">
                <h2
                  className="font-serif text-2xl font-bold text-foreground mb-6"
                  data-testid="contact-form-title"
                >
                  Send us a Message
                </h2>

                <form
                  onSubmit={handleSubmit}
                  className="space-y-6"
                  data-testid="contact-form"
                >
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label
                        htmlFor="firstName"
                        className="block text-sm font-medium text-foreground mb-2"
                      >
                        First Name
                      </Label>
                      <Input
                        type="text"
                        id="firstName"
                        value={formData.firstName}
                        onChange={(e) =>
                          handleChange("firstName", e.target.value)
                        }
                        data-testid="input-first-name"
                      />
                    </div>
                    <div>
                      <Label
                        htmlFor="lastName"
                        className="block text-sm font-medium text-foreground mb-2"
                      >
                        Last Name
                      </Label>
                      <Input
                        type="text"
                        id="lastName"
                        value={formData.lastName}
                        onChange={(e) =>
                          handleChange("lastName", e.target.value)
                        }
                        data-testid="input-last-name"
                      />
                    </div>
                  </div>

                  <div>
                    <Label
                      htmlFor="email"
                      className="block text-sm font-medium text-foreground mb-2"
                    >
                      Email Address
                    </Label>
                    <Input
                      type="email"
                      id="email"
                      value={formData.email}
                      onChange={(e) => handleChange("email", e.target.value)}
                      required
                      data-testid="input-email"
                    />
                  </div>

                  <div>
                    <Label
                      htmlFor="phone"
                      className="block text-sm font-medium text-foreground mb-2"
                    >
                      Phone Number (Optional)
                    </Label>
                    <Input
                      type="tel"
                      id="phone"
                      value={formData.phone}
                      onChange={(e) => handleChange("phone", e.target.value)}
                      data-testid="input-phone"
                    />
                  </div>

                  <div>
                    <Label
                      htmlFor="subject"
                      className="block text-sm font-medium text-foreground mb-2"
                    >
                      Subject
                    </Label>
                    <Select
                      value={formData.subject}
                      onValueChange={(value) => handleChange("subject", value)}
                    >
                      <SelectTrigger data-testid="select-subject">
                        <SelectValue placeholder="Select a subject" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="general">General Inquiry</SelectItem>
                        <SelectItem value="order">Order Question</SelectItem>
                        <SelectItem value="wholesale">
                          Wholesale Opportunities
                        </SelectItem>
                        <SelectItem value="beekeeping">
                          Beekeeping Questions
                        </SelectItem>
                        <SelectItem value="custom">Custom Orders</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label
                      htmlFor="message"
                      className="block text-sm font-medium text-foreground mb-2"
                    >
                      Message
                    </Label>
                    <Textarea
                      id="message"
                      rows={6}
                      value={formData.message}
                      onChange={(e) => handleChange("message", e.target.value)}
                      placeholder="Tell us about your inquiry..."
                      required
                      data-testid="textarea-message"
                    />
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-primary text-primary-foreground hover:bg-accent py-3 font-semibold"
                    data-testid="submit-message-button"
                  >
                    <Send className="mr-2 h-4 w-4" />
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Contact Information */}
            <div className="space-y-8">
              {/* Business Info */}
              <Card
                className="bg-background border-border"
                data-testid="business-info-card"
              >
                <CardContent className="p-8">
                  <h3
                    className="font-serif text-xl font-bold text-foreground mb-6"
                    data-testid="business-info-title"
                  >
                    Visit Our Farm
                  </h3>

                  <div className="space-y-4">
                    {contactInfo.map((info, index) => (
                      <div
                        key={index}
                        className="flex items-start space-x-4"
                        data-testid={`contact-info-${index}`}
                      >
                        <div className="bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
                          {info.icon}
                        </div>
                        <div>
                          <h4 className="font-semibold text-foreground">
                            {info.title}
                          </h4>
                          <p className="text-muted-foreground whitespace-pre-line">
                            {info.content}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Social Media */}
              <Card
                className="bg-background border-border"
                data-testid="social-media-card"
              >
                <CardContent className="p-8">
                  <h3
                    className="font-serif text-xl font-bold text-foreground mb-6"
                    data-testid="social-media-title"
                  >
                    Follow Our Journey
                  </h3>

                  <div className="grid grid-cols-2 gap-4">
                    {socialLinks.map((social) => (
                      <a
                        key={social.name}
                        href="#"
                        className="flex items-center space-x-3 p-4 bg-primary/5 rounded-lg hover:bg-primary/10 transition-colors"
                        data-testid={`social-link-${social.name.toLowerCase()}`}
                      >
                        <span className="text-xl">{social.icon}</span>
                        <span className="font-medium text-foreground">
                          {social.name}
                        </span>
                      </a>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Map Placeholder */}
              <Card
                className="bg-background border-border"
                data-testid="map-card"
              >
                <CardContent className="p-8">
                  <h3
                    className="font-serif text-xl font-bold text-foreground mb-6"
                    data-testid="map-title"
                  >
                    Find Us
                  </h3>
                  <div className="relative">
                    <img
                      src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=300"
                      alt="Aerial view of Golden Hive farm location"
                      className="w-full h-48 object-cover rounded-lg"
                      data-testid="map-image"
                    />
                    <div className="absolute inset-0 bg-primary/20 rounded-lg flex items-center justify-center">
                      <Button
                        className="bg-card text-foreground shadow-lg hover:shadow-xl"
                        data-testid="get-directions-button"
                      >
                        <MapPin className="mr-2 h-4 w-4" />
                        Get Directions
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
