
import { User } from "./user.model";

export interface Message {
  id: number;
  text: string;
  timestamp: Date;
  author: User;
}