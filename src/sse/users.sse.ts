import { onLogout } from "@/helpers/functions";

interface THandlerProps {
  userId: number;
}

const usersSse = (userId: number) => ({
  "user.disabled": ({ userId: targetId }: THandlerProps) => {
    if (targetId === userId) onLogout();
  },
  "user.deleted": ({ userId: targetId }: THandlerProps) => {
    if (targetId === userId) onLogout();
  },
});

export default usersSse;
