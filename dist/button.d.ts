import { type VariantProps } from "cva";
export declare const buttonStyles: import("cva").CVAComponent<Omit<{
    base: string;
    variants: {
        size: {
            unset: string;
            default: string;
            sm: string;
            lg: string;
            icon: string;
        };
        variant: {
            unset: string;
            default: string;
            destructive: string;
            outline: string;
            arrow: string;
            secondary: string;
            ghost: string;
            link: string;
        };
    };
    defaultVariants: {
        variant: "default";
        size: "default";
    };
}, "defaultVariants"> & {
    variants: {
        size: {
            unset: string;
            default: string;
            sm: string;
            lg: string;
            icon: string;
        };
        variant: {
            unset: string;
            default: string;
            destructive: string;
            outline: string;
            arrow: string;
            secondary: string;
            ghost: string;
            link: string;
        };
    } & import("cva").CVAVariantShape;
    defaultVariants: Omit<{}, "size" | "variant"> & {
        variant: "default";
        size: "default";
    };
}, {
    size: {
        unset: string;
        default: string;
        sm: string;
        lg: string;
        icon: string;
    };
    variant: {
        unset: string;
        default: string;
        destructive: string;
        outline: string;
        arrow: string;
        secondary: string;
        ghost: string;
        link: string;
    };
} & import("cva").CVAVariantShape>;
export type ButtonVariants = VariantProps<typeof buttonStyles>;
//# sourceMappingURL=button.d.ts.map