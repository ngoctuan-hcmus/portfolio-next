import Image from 'next/image';
import { cn } from '@/lib/utils';

type Props = {
  size?: 'hero' | 'about';
  priority?: boolean;
};

export function CircularAvatar({ size = 'hero', priority = false }: Props) {
  const dimensionClass =
    size === 'about'
      ? 'h-[152px] w-[152px] md:h-[192px] md:w-[192px]'
      : 'h-[152px] w-[152px] md:h-[216px] md:w-[216px]';

  return (
    <div className="inline-flex justify-self-center md:justify-self-start">
      <div className="inline-block shrink-0 rounded-full bg-primary p-[2.5px]">
        <div className="rounded-full bg-background p-[6px] transition-colors duration-300">
          <div className="rounded-full bg-border p-px">
            <Image
              src="/NgocTuandz.jpg"
              alt="Chân dung Nguyễn Ngọc Tuấn"
              width={216}
              height={216}
              priority={priority}
              className={cn(
                'aspect-square shrink-0 rounded-full object-cover object-[50%_20%]',
                dimensionClass,
              )}
            />
          </div>
        </div>
      </div>
    </div>
  );
}