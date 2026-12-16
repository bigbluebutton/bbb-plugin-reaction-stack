export interface UserReaction {
  createdAt: string; // ISO string
  expiresAt: string; // ISO string
  reactionEmoji: string;
  userId: string;
  user: {
    name: string;
    color: string;
  };
}

export interface UserReactionResponse {
  user_reaction_stream: UserReaction[];
}

export interface OwnUserResponse {
  user_current: {
    userId: string;
    name: string;
    color: string;
    isModerator: boolean;
    locked: boolean;
    reactionEmoji: string | null;
  }[];
}
