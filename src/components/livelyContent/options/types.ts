export interface MenuItemProps {
  text: string;
  endIcon?: React.ReactNode;
  active?: boolean;
  onClick?: () => void;
  delay?: number;
}

export interface BackButtonProps {
  onClick: () => void;
}
