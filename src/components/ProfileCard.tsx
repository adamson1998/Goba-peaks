import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

interface ProfileCardProps {
  name?: string;
  bio?: string;
  image: string;
  followUrl?: string;
}

const ProfileCard = ({ name = "Owner", bio = "", image, followUrl = "https://instagram.com/whistlingwoods" }: ProfileCardProps) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(ref, { margin: "-100px", once: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40, scale: 1.1 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 40, scale: 1.1 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      whileHover={{ scale: 0.98 }}
      whileTap={{ scale: 0.95 }}
      className="w-full cursor-pointer"
    >
      <Card className="max-w-sm w-full shadow-elegant overflow-hidden rounded-xl">
        <img src={image} alt={name} className="w-full h-40 object-cover" />
        <CardContent className="p-6 text-center">
          <h3 className="font-medium text-lg text-foreground mb-2">{name}</h3>
          {bio && <p className="text-muted-foreground text-sm mb-4">{bio}</p>}
          <Button asChild variant="gold" size="sm" className="mx-auto">
            <a href={followUrl} target="_blank" rel="noopener noreferrer">
              Follow
            </a>
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default ProfileCard;
