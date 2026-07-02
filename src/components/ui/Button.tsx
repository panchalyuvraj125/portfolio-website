import React from 'react';
import { cn } from '../../utils/cn';
import { Magnet } from './Magnet';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'ghost';
  children: React.ReactNode;
  href?: string;
  target?: string;
}

export function Button({ variant = 'primary', className, children, href, target, ...props }: ButtonProps) {
  const baseClasses = "rounded-full font-medium uppercase tracking-widest transition-all duration-300 flex items-center justify-center";
  
  const variants = {
    primary: "px-8 py-3 sm:px-10 sm:py-3.5 md:px-12 md:py-4 text-xs sm:text-sm md:text-base text-white outline outline-2 outline-offset-[-3px] outline-white/80 hover:outline-white bg-gradient-to-br from-[#18011F] via-[#B600A8] to-[#7621B0] shadow-[0px_4px_4px_rgba(181,1,167,0.25),inset_4px_4px_12px_#7721B1] hover:shadow-[0px_6px_12px_rgba(181,1,167,0.4),inset_4px_4px_12px_#7721B1]",
    ghost: "px-8 py-3 sm:px-10 sm:py-3.5 text-sm sm:text-base text-[#D7E2EA] border-2 border-[#D7E2EA] hover:bg-[#D7E2EA]/10"
  };

  const Component = href ? 'a' : 'button';
  
  return (
    <Magnet strength={4} padding={40}>
      <Component 
        href={href}
        target={target}
        rel={target === '_blank' ? 'noreferrer' : undefined}
        className={cn(baseClasses, variants[variant], className)}
        {...(props as any)}
      >
        {children}
      </Component>
    </Magnet>
  );
}
