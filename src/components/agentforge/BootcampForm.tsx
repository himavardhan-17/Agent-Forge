'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useActionState, useEffect } from 'react';

import {
  bootcampSchema,
  type BootcampFormValues,
  TSHIRT_SIZES,
} from '@/lib/types';
import { registerForEvent } from '@/app/actions';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { ArrowRight } from 'lucide-react';

export function BootcampForm() {
  const form = useForm<BootcampFormValues>({
    resolver: zodResolver(bootcampSchema),
    defaultValues: {
      fullName: '',
      email: '',
      phone: '',
      college: '',
      tshirtSize: undefined,
    },
  });

  const [state, formAction, isPending] = useActionState(registerForEvent, {
    status: 'idle',
  });
  const { toast } = useToast();

  useEffect(() => {
    if (state.status === 'success') {
      form.reset();
      window.location.href = 'https://pages.razorpay.com/pl_S9g5oXDQNPdTKq/view';
    } else if (state.status === 'error') {
      toast({
        variant: 'destructive',
        title: 'Something went wrong',
        description: state.message || 'There was an error with your submission.',
      });
    }
  }, [state, toast, form]);

  return (
    <Form {...form}>
      <form action={formAction}>
        <input type="hidden" name="eventType" value="bootcamp" />
        <input type="hidden" name="tshirtSize" value={form.watch('tshirtSize') || ''} />
        <Card>
          <CardHeader>
            <CardTitle className="text-brand-dark-heading">
              Bootcamp Registration
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <FormField
                control={form.control}
                name="fullName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Full Name</FormLabel>
                    <FormControl>
                      <Input placeholder="John Doe" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input placeholder="john.doe@example.com" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="phone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Phone Number</FormLabel>
                    <FormControl>
                      <Input placeholder="9876543210" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="college"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>College Name</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Vardhaman College of Engineering"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="tshirtSize"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>T-Shirt Size</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a size" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {TSHIRT_SIZES.map((size) => (
                          <SelectItem key={size} value={size}>
                            {size}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <div className="flex justify-end pt-6">
              <Button
                type="submit"
                size="lg"
                className="w-full sm:w-auto"
                disabled={isPending}
              >
                {isPending ? 'Submitting...' : 'Proceed to Payment'}
                {!isPending && <ArrowRight />}
              </Button>
            </div>
          </CardContent>
        </Card>
      </form>
    </Form>
  );
}
