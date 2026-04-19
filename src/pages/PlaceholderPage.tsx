import { Card } from "@/components/ui/card";
import { Construction } from "lucide-react";

const PlaceholderPage = ({ title }: { title: string }) => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-semibold tracking-tight">{title}</h2>
        <p className="text-sm text-muted-foreground mt-1">This module is part of the UI shell — content will appear here.</p>
      </div>
      <Card className="p-12 border-dashed border-border/80 bg-card flex flex-col items-center justify-center text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-secondary text-primary">
          <Construction className="h-6 w-6" />
        </div>
        <h3 className="mt-5 font-display text-xl font-semibold">{title} module</h3>
        <p className="mt-2 text-sm text-muted-foreground max-w-md">
          This page is reserved for the {title.toLowerCase()} interface. Tables, forms and analytics
          for this section will be wired in once backend integration begins.
        </p>
      </Card>
    </div>
  );
};

export default PlaceholderPage;
