// TODO: width x height type cards, same with input field
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { SelectSeparator, Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { createFileRoute } from '@tanstack/react-router';
import { Controller, useForm } from 'react-hook-form';
import { AppHeader } from '../components/Headers';
import { Field, FieldContent, FieldDescription, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field';
import { useState } from 'react';
import DPICard from '../components/DPICard';
export const Route = createFileRoute('/')({
    component: Index,
});

function Index() {
    const [formData, setformData] = useState({ value: '0', value_type: 'Value', value_unit: 'v' });
    const { register, handleSubmit, watch, formState, control } = useForm();
    let value_to_cm;
    const onSubmit = (data) => {
        setformData(data);
        console.log(' ', data);
    };
    // console.log(watch('value'));
    // console.log(watch('value_type'));
    return (
        <main className="px-4">
            <AppHeader />

            <form onSubmit={handleSubmit(onSubmit)}>
                <div className="flex my-4 w-full container  items-center gap-4">
                    <div className='flex flex-col gap-2 ' >
                        <Label htmlFor="entered_height">Enter Height</Label> <Input {...register('height', { required: true })} id="entered_height" type="number" placeholder="Height" />
                    </div>
                    <div className='flex flex-col gap-2 ' >
                        {' '}
                        <Label htmlFor="entered_width">Enter Width</Label> <Input {...register('width', { required: true })} id="entered_width" type="number" placeholder="Width" />
                    </div>
                    <div className='flex flex-col gap-2 ' >
                        <Label htmlFor="entered_unit">Enter Unit</Label>
                        <Controller
                            register="value_type"
                            defaultValue="meter"
                            name="value_type"
                            control={control}
                            render={({ field, fieldState }) => (
                                <Field orientation="responsive" data-invalid={fieldState.invalid}>
                                    <Select name={field.name} value={field.value} onValueChange={field.onChange}>
                                        <SelectTrigger className="min-w-[120px]">
                                            <SelectValue placeholder="Select" />
                                        </SelectTrigger>
                                        <SelectContent position="item-aligned">
                                            <SelectItem value="millimeter">millimeter (mm)</SelectItem>
                                            <SelectItem value="centimeter">centimeter (cm)</SelectItem>
                                            <SelectItem value="inch">inch (in)</SelectItem>
                                            <SelectItem value="meter">meter (m)</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </Field>
                            )}
                        />
                    </div>
                    <Button   type="submit">
                        Bulk Convert
                    </Button>
                </div>
            </form>

            <section className="grid gap-2 grid-cols-2 md:grid-cols-3  ">
                <DPICard value_unit={formData.value_unit} value_type={formData.value_type} height={formData.height} width={formData.width} dpi_of_card="72" description="Web and screen graphics: This is a standard for images viewed on a monitor, although higher-resolution screens are becoming more common." />
                <DPICard value_unit={formData.value_unit} value_type={formData.value_type} height={formData.height} width={formData.width} dpi_of_card="150" description="Posters and large prints: This is a good balance for large format items that are viewed from a distance, such as posters or some canvas prints." />
                <DPICard value_unit={formData.value_unit} value_type={formData.value_type} height={formData.height} width={formData.width} dpi_of_card="200" description="Posters and large prints: This is a good balance for large format items that are viewed from a distance, such as posters or some canvas prints." />
                <DPICard value_unit={formData.value_unit} value_type={formData.value_type} height={formData.height} width={formData.width} dpi_of_card="300" description="High-quality print: The standard for professional printing, including photos, flyers, and business cards where fine detail is crucial." />
                <DPICard value_unit={formData.value_unit} value_type={formData.value_type} height={formData.height} width={formData.width} dpi_of_card="600" description="High-detail and professional prints: Used for projects requiring very fine detail, such as high-quality line art, fine art prints, or detailed vector graphics." />
                <DPICard value_unit={formData.value_unit} value_type={formData.value_type} height={formData.height} width={formData.width} dpi_of_card="1200" description="High-detail and professional prints: Used for projects requiring very fine detail, such as high-quality line art, fine art prints, or detailed vector graphics." />
                {/* <Card>
                    <CardHeader>
                        <CardTitle>
                            {' '}
                            {formData.value}
                            {formData.value_unit} to Pixels{' '}
                        </CardTitle>
                        <CardDescription>75 DPI</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <h1 className="text-4xl font-bold"> {formData.value} </h1>
                    </CardContent>
                    <CardFooter>ideal for falanna dhimka</CardFooter>
                </Card>{' '}
                <Card>
                    <CardHeader>
                        <CardTitle>
                            {' '}
                            {formData.value}
                            {formData.value_unit} to Pixels{' '}
                        </CardTitle>
                        <CardDescription>75 DPI</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <h1 className="text-4xl font-bold"> {formData.value} </h1>
                    </CardContent>
                    <CardFooter>ideal for falanna dhimka</CardFooter>
                </Card>{' '}
                <Card>
                    <CardHeader>
                        <CardTitle>
                            {' '}
                            {formData.value}
                            {formData.value_unit} to Pixels{' '}
                        </CardTitle>
                        <CardDescription>75 DPI</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <h1 className="text-4xl font-bold"> {formData.value} </h1>
                    </CardContent>
                    <CardFooter>ideal for falanna dhimka</CardFooter>
                </Card> */}
            </section>
        </main>
    );
}
