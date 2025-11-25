import React, { ReactNode } from "react";
import './estilos.css'; 

interface LayoutProps {
  children: ReactNode;
}

export default function MedellinLayout({ children }: LayoutProps) {
  return (
    <section>
      {children}
    </section>
  );
}
