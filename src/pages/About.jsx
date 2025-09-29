import { Card, CardContent } from "@/components/ui/card";
import { Sprout, Gem, Users } from "lucide-react";

const values = [
  {
    icon: <Sprout className="text-primary text-3xl" />,
    title: "Sustainability First",
    description: "We practice regenerative beekeeping that enhances biodiversity and supports local ecosystems."
  },
  {
    icon: <Gem className="text-primary text-3xl" />,
    title: "Uncompromising Quality",
    description: "Every jar is carefully tested and meets our strict standards for purity, flavor, and nutritional value."
  },
  {
    icon: <Users className="text-primary text-3xl" />,
    title: "Community Impact",
    description: "Supporting local farmers, educating about pollinators, and giving back to our community."
  }
];

const team = [
  {
    name: "Michael Henderson",
    title: "Master Beekeeper & Owner",
    description: "Third-generation beekeeper with 25+ years experience in sustainable honey production.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400"
  },
  {
    name: "Sarah Chen",
    title: "Quality Control Manager",
    description: "Food scientist ensuring every batch meets our strict quality and purity standards.",
    image: "https://images.unsplash.com/photo-1494790108755-2616b612b789?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400"
  },
  {
    name: "David Martinez",
    title: "Apiary Manager",
    description: "Environmental specialist focused on bee health and sustainable hive management practices.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400"
  }
];

export default function About() {
  return (
    <div data-testid="about-page">
      <section className="py-20 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Hero Section */}
          <div className="text-center mb-16" data-testid="about-hero">
            <h1 className="font-serif text-4xl sm:text-5xl font-bold text-foreground mb-6" data-testid="about-title">
              Our Sweet Story
            </h1>
            <p className="text-muted-foreground text-xl max-w-3xl mx-auto" data-testid="about-subtitle">
              Three generations of beekeepers dedicated to sustainable practices, quality honey production, and protecting our precious pollinators.
            </p>
          </div>

          {/* Story Section */}
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-20" data-testid="story-section">
            <div>
              <h2 className="font-serif text-3xl font-bold text-foreground mb-6" data-testid="story-title">
                From Grandfather's Legacy to Modern Sustainability
              </h2>
              <p className="text-muted-foreground mb-4">
                It all began in 1953 when our grandfather, Thomas Henderson, started with just three hives in the rolling hills of Vermont...
              </p>
              <p className="text-muted-foreground mb-4">
                Today, we manage over 200 hives across pristine wildflower meadows, producing some of the finest artisanal honey in New England...
              </p>
              <p className="text-muted-foreground">
                We believe that happy, healthy bees produce the best honey...
              </p>
            </div>
            <div>
              <img 
                src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
                alt="Beekeeper tending to hives in meadow" 
                className="rounded-xl shadow-lg w-full h-auto"
                data-testid="story-image"
              />
            </div>
          </div>

          {/* Mission & Values */}
          <Card className="bg-muted/30 mb-20" data-testid="mission-section">
            <CardContent className="p-8 lg:p-12">
              <div className="text-center mb-12">
                <h2 className="font-serif text-3xl font-bold text-foreground mb-4" data-testid="mission-title">
                  Our Mission & Values
                </h2>
                <p className="text-muted-foreground text-lg" data-testid="mission-subtitle">
                  Committed to excellence in every drop while protecting our environment for future generations.
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-8">
                {values.map((value, index) => (
                  <div key={index} className="text-center" data-testid={`value-${index}`}>
                    <div className="bg-primary/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                      {value.icon}
                    </div>
                    <h3 className="font-semibold text-xl text-foreground mb-3">{value.title}</h3>
                    <p className="text-muted-foreground">{value.description}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Team Section */}
          <div className="text-center mb-12" data-testid="team-section">
            <h2 className="font-serif text-3xl font-bold text-foreground mb-4" data-testid="team-title">
              Meet Our Team
            </h2>
            <p className="text-muted-foreground text-lg" data-testid="team-subtitle">
              The passionate individuals behind God is faithful exceptional honey.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div key={index} className="text-center" data-testid={`team-member-${index}`}>
                <img 
                  src={member.image} 
                  alt={member.name}
                  className="w-32 h-32 rounded-full object-cover mx-auto mb-4"
                  data-testid={`team-member-image-${index}`}
                />
                <h3 className="font-semibold text-lg text-foreground" data-testid={`team-member-name-${index}`}>
                  {member.name}
                </h3>
                <p className="text-primary font-medium" data-testid={`team-member-title-${index}`}>
                  {member.title}
                </p>
                <p className="text-muted-foreground text-sm mt-2" data-testid={`team-member-description-${index}`}>
                  {member.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
