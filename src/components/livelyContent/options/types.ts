export interface MenuItemProps {
  text: string;
  endIcon?: React.ReactNode;
  activeSubscriber?: {
    stateName: "expressionOverwrite" | "dressOverwrite" | "backgroundOverwrite";
    value: string | null;
  };
  onClick?: () => void;
  delay?: number;
}

export interface BackButtonProps {
  onClick: () => void;
}
