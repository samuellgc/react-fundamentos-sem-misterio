import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart, MessageCircle, Share2 } from "lucide-react";

type UserCardProps = {
  name: string;
  role: string;
  avatar?: string;
  isOnline: boolean;
};

export const UserCard = ({ name, role, avatar, isOnline }: UserCardProps) => {
  const [likes, setLikes] = useState(0);
  const [isLiked, setIsLiked] = useState(false);

  const handleLike = () => {
    if (isLiked) {
      setLikes(likes - 1);
      setIsLiked(false);
    } else {
      setLikes(likes + 1);
      setIsLiked(true);
    }
  };

  return (
    <Card className="w-full max-w-sm">
      <CardHeader className="text-center">
        <div className="relative mx-auto">
          <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-xl">
            {avatar || name.charAt(0)}
          </div>
          {isOnline && (
            <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-white"></div>
          )}
        </div>
        <CardTitle className="text-lg">{name}</CardTitle>
        <CardDescription>{role}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex justify-between items-center">
          <Button
            variant={isLiked ? "default" : "outline"}
            size="sm"
            onClick={handleLike}
            className="flex items-center gap-2"
          >
            <Heart size={16} className={isLiked ? "fill-current" : ""} />
            {likes}
          </Button>
          <Button variant="outline" size="sm">
            <MessageCircle size={16} />
          </Button>
          <Button variant="outline" size="sm">
            <Share2 size={16} />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};
