import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";

const MotionCard = motion(Card);
import ProfileCard from "./ProfileCard";
import aboutImage from "@/assets/un1.jpg";
import roomDeluxe from "@/assets/litle.jpg";
import roomStandard from "@/assets/mai.jpg";
import ro1 from "@/assets/stay.jpg";
import logo from "@/assets/logas.png";
import heroBackground from "@/assets/AD4I8481.jpg";

const AboutUsSection = () => {
  return (
    <section id="about" className="bg-background">
      {/* Hero Image Section */}
      <div className="relative w-full h-[400px] md:h-[500px] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url(${heroBackground})`,
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/60" />
      
        </div>

        {/* Hero Content */}
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6">
          <motion.p
            className="text-white text-sm tracking-[0.3em] uppercase mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            OUR STORY
          </motion.p>

          <motion.h1
            className="font-serif text-4xl md:text-5xl lg:text-6xl text-ivory leading-tight mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            About Goba peaks
          </motion.h1>

          <motion.div
            className="w-24 h-0.5 bg-gold mb-4"
            initial={{ opacity: 0, scaleX: 0 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          />

          <motion.p
            className="text-ivory/90 text-base md:text-lg lg:text-xl max-w-3xl font-light"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            Where timeless elegance meets modern comfort. Discover an unforgettable sanctuary of luxury and tranquility.
          </motion.p>
        </div>
      </div>

      {/* Main Content Section */}
      <div className="py-24">
        <div className="container mx-auto px-6">
          <div className="flex flex-col items-center">
            <p className="text-gold text-sm tracking-[0.3em] uppercase mb-6">
              OUR OWNER
            </p>

            <MotionCard
              className="max-w-3xl w-full bg-gradient-to-br from-gold/10 to-background/80 shadow-elegant border-0"
              whileHover={{ scale: 0.98 }}
              transition={{ duration: 0.25 }}
            >
              <CardContent className="p-8 md:p-12 text-center">
                <img
                  src={logo}
                  alt="Whistling Woods Logo"
                  className="mx-auto mb-4 w-16 md:w-20 h-auto object-contain"
                />

                <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-4">
                  WHISTLING WOODS COMPANY
                </h2>

                <div className="mx-auto w-24 h-0.5 bg-gold mb-6" />

                <p className="text-muted-foreground leading-relaxed">
                  Whistling Woods is a premier property management company focused
                  on delivering exceptional living experiences through meticulous
                  attention to detail, elevated design, and personalized service.
                  Our dedication to quality ensures residents and guests enjoy
                  comfort, style, and a genuine sense of community.
                </p>
              </CardContent>
            </MotionCard>

            {/* Section for other residentials + profile card */}
            <div className="mt-16 w-full text-center">
              <p className="text-gold text-sm tracking-[0.12em] uppercase mb-4">
                OTHER RESIDENTIAL OWNED BY WHISTLING WOODS
              </p>

              <div className="mt-8 w-full">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 items-start justify-center">
                  {[
                    {
                      id: 1,
                      image: aboutImage,
                      name: "Unreal Homes",
                      bio: "Location: Dar es salaam-Kijitonyama.",
                      followUrl:
                        "https://www.instagram.com/unrealhomes_apartments?igsh=MTgwZGt0dmtub3A2dw==",
                    },
                    {
                      id: 2,
                      image: roomDeluxe,
                      name: "Litle Hideaway",
                      bio: "Location: Dae sa salaam-Kisutu.",
                      followUrl:
                        "https://www.instagram.com/littlehideaway_apartment?igsh=MXZyNm90eGF2b2lnNg==",
                    },
                    {
                      id: 3,
                      image: roomStandard,
                      name: "MaisonLuxe",
                      bio: "Location: Dodoma.",
                      followUrl:
                        "https://www.instagram.com/maisonluxe_apartments?igsh=NG9maWgyMnA1MHpz",
                    },
                    {
                      id: 4,
                      image: ro1,
                      name: "Staycation Villa",
                      bio: "Location: Dodoma.",
                      followUrl:
                        "https://www.instagram.com/staycationvillas_apartment?igsh=cGNydHo1N3JycnBu",
                    },
                  ].map((r) => (
                    <div key={r.id} className="flex justify-center">
                      <ProfileCard
                        image={r.image}
                        name={r.name}
                        bio={r.bio}
                        followUrl={r.followUrl}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUsSection;