import { useAuth } from "../context/AuthContext";

export default function useRole() {
  const { role } = useAuth();

  return {
    role,

    isGuest: role === "guest",
    isReader: role === "reader",
    isPublisher: role === "publisher",
    isFactChecker: role === "fact-checker",
    isExpert: role === "expert",

    hasRole: (...roles) => roles.includes(role),
  };
}