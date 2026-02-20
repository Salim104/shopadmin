"use client";

import { useEffect, useState } from "react";
import { CldUploadWidget } from "next-cloudinary";
import { ImagePlus, Trash, ImageIcon } from "lucide-react";
import { Button } from "@/components/shared/ui/button";
import Image from "next/image";

interface ImageUploadProps {
  disabled?: boolean;
  onChange: (value: string) => void;
  onRemove: (value: string) => void;
  value: string[];
}

const ImageUpload: React.FC<ImageUploadProps> = ({
  disabled,
  onChange,
  onRemove,
  value
}) => {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const onUpload = (result: any) => {
    if (result.event === 'success') {
      onChange(result.info.secure_url);
    }
  };

  if (!isMounted) {
    return null;
  }

  return ( 
    <div className="space-y-4 w-full">
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {value.map((url) => (
          <div key={url} className="relative aspect-square rounded-xl overflow-hidden bg-muted/50 border border-border">
            <div className="z-10 absolute top-2 right-2">
              <Button type="button" onClick={() => onRemove(url)} variant="destructive" size="icon" className="h-8 w-8">
                <Trash className="h-4 w-4" />
              </Button>
            </div>
            <Image
              fill
              className="object-cover"
              alt="Product Image"
              src={url}
            />
          </div>
        ))}
        
        <CldUploadWidget 
          onSuccess={onUpload} 
          uploadPreset={process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET}
        >
          {({ open }) => {
            const onClick = () => {
              open();
            };

            return (
              <button
                type="button"
                disabled={disabled}
                onClick={onClick}
                className="aspect-square bg-muted/50 border-2 border-dashed border-border rounded-xl flex flex-col items-center justify-center text-muted-foreground hover:border-primary/50 hover:text-primary transition-all cursor-pointer"
              >
                <ImagePlus className="h-8 w-8 mb-2" />
                <span className="text-xs font-medium">Add Images</span>
              </button>
            );
          }}
        </CldUploadWidget>
      </div>
      {value.length === 0 && (
        <div className="flex flex-col items-center justify-center py-10 border-2 border-dashed border-border rounded-xl bg-muted/30">
          <ImageIcon className="h-10 w-10 text-muted-foreground mb-2" />
          <p className="text-xs text-muted-foreground font-medium">No images uploaded yet</p>
        </div>
      )}
    </div>
  );
}
 
export default ImageUpload;
