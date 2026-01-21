import { HoverCard, HoverCardContent, HoverCardTrigger } from '@/components/ui/hover-card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { cn } from '@/lib/utils';
import { IconArrowRightBar, IconCopy, IconInfoCircle } from '@tabler/icons-react';
const DPICard = ({ height, width, description, value_unit, value_type, dpi_of_card }) => {
    let height_to_cm = 0;
    let width_to_cm = 0;

    switch (value_type) {
        case 'millimeter':
            height_to_cm = height * 10;
            width_to_cm = width * 10;
            value_unit = 'mm';
            break;

        case 'centimeter':
            height_to_cm = height * 1;
            width_to_cm = width * 1;
            value_unit = 'cm';
            break;

        case 'inch':
            height_to_cm = height * 2.54;
            width_to_cm = width * 2.54;
            value_unit = 'in';
            break;

        case 'meter':
            height_to_cm = height * 100;
            width_to_cm = width * 100;
            value_unit = 'm';
            break;

        default:
            height_to_cm = height * 0;
            width_to_cm = width * 0;
            value_unit = 'cm';

            break;
    }

    return (
        <Card>
            <CardHeader>
                <section>
                    {' '}
                    <CardTitle>
                        Converted <Badge className="bg-violet-800/40 border border-violet-800/60 text-violet-200 " > @{dpi_of_card} DPI</Badge>
                    </CardTitle>
                    {/* <CardTitle> {value} {value_unit} <IconArrowRightBar className="inline"/> px</CardTitle> */}
                    <CardDescription>
                        {value_type}
                        {/* {height}{value_unit} x {width}{value_unit}  */}
                        <IconArrowRightBar  strokeWidth={1} className="inline mx-1  " />
                        pixels
                    </CardDescription>
                </section>
            </CardHeader>
            <CardContent>
                <h1 className="text-2xl font-bold">
                    <TooltipProvider>
                        <Tooltip>
                            <TooltipTrigger>
                                <IconCopy
                                    onClick={() => {
                                        window.navigator.clipboard.writeText((((height_to_cm ||0) / 2.54) * dpi_of_card).toFixed(2));
                                    }}
                                    strokeWidth={1.5}
                                    className="mr-2 size-5   "
                                />
                            </TooltipTrigger>
                            <TooltipContent>Click to copy height</TooltipContent>
                        </Tooltip>
                    </TooltipProvider>
                    H: {(((height_to_cm ||0) / 2.54) * dpi_of_card).toFixed(2)}
                    <span className="text-sm font-normal text-accent-foreground/60">px</span>{' '}
                </h1>
                <h1 className="text-2xl font-bold">
                    <TooltipProvider>
                        <Tooltip>
                            <TooltipTrigger>
                                <IconCopy
                                    onClick={() => {
                                        window.navigator.clipboard.writeText((((width_to_cm ||0) / 2.54) * dpi_of_card).toFixed(2));
                                    }}
                                    strokeWidth={1.5}
                                    className="mr-2 size-5   "
                                />
                            </TooltipTrigger>
                            <TooltipContent>Click to copy width</TooltipContent>
                        </Tooltip>
                    </TooltipProvider>
                    W: {(((width_to_cm ||0) / 2.54) * dpi_of_card).toFixed(2)}
                    <span className="text-sm font-normal text-accent-foreground/60">px</span>{' '}
                </h1>
            </CardContent>
            <Separator />

            <CardFooter className="flex -my-2 justify-between text-accent-foreground/60 font-normal ">
                {<div className={cn(height > width ? 'h-10 w-8' : 'h-8 w-10', '  border border-muted-foreground/40 bg-muted-foreground/20 flex items-center justify-center  text-[10px] text-foreground ')}> {dpi_of_card}</div>}
                <span className="  text-xs  ">
                    {height || 0}
                    {value_unit} x {width || 0}
                    {value_unit}{' '}
                </span>{' '}
                <TooltipProvider>
                    <Tooltip>
                        <TooltipTrigger>
                            <IconInfoCircle />
                        </TooltipTrigger>
                        <TooltipContent className="w-[250px]">
                            <h1 className="text-md font-semibold  ">Additional Information</h1>
                            <p>{description}</p>
                        </TooltipContent>
                    </Tooltip>
                </TooltipProvider>{' '}
            </CardFooter>
        </Card>
    );
};

export default DPICard;
