'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useActionState, useEffect, useState } from 'react';

import {
  hackathonComboSchema,
  type HackathonComboFormValues,
  TSHIRT_SIZES,
  EventType,
} from '@/lib/types';
import { registerForEvent } from '@/app/actions';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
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
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import { ArrowRight, Users } from 'lucide-react';

interface HackathonComboFormProps {
  eventType: Extract<EventType, 'hackathon' | 'combo'>;
}

export function HackathonComboForm({ eventType }: HackathonComboFormProps) {
  const form = useForm<HackathonComboFormValues>({
    resolver: zodResolver(hackathonComboSchema),
    defaultValues: {
      teamName: '',
      teamSize: '3',
      teamLeadName: '',
      teamLeadEmail: '',
      teamLeadPhone: '',
      teamLeadTshirtSize: undefined,
      transactionId: '',
      paymentScreenshot: undefined,
      member2Name: '',
      member2TshirtSize: undefined,
      member3Name: '',
      member3TshirtSize: undefined,
      member4Name: '',
      member4TshirtSize: undefined,
    },
  });

  const [state, formAction, isPending] = useActionState(registerForEvent, {
    status: 'idle',
  });
  const { toast } = useToast();

  const teamSize = form.watch('teamSize');
  const [totalAmount, setTotalAmount] = useState(615 * 3);

  useEffect(() => {
    if (state.status === 'success') {
      toast({
        title: 'Registration Submitted!',
        description:
          "Your team's registration has been received and is pending verification.",
      });
      form.reset();
    } else if (state.status === 'error') {
      toast({
        variant: 'destructive',
        title: 'Something went wrong',
        description:
          state.message || 'There was an error with your submission.',
      });
    }
  }, [state, toast, form]);

  useEffect(() => {
    const size = parseInt(teamSize, 10);
    setTotalAmount(615 * size);
    if (size === 3) {
      form.setValue('member4Name', undefined);
      form.setValue('member4TshirtSize', undefined);
    }
  }, [teamSize, form]);

  return (
    <Form {...form}>
      <form action={formAction}>
        <input type="hidden" name="eventType" value={eventType} />
        <Card>
          <CardHeader>
            <CardTitle className="text-brand-dark-heading capitalize">
              {eventType} Registration
            </CardTitle>
            <CardDescription>
              Please fill in the details for your team.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-8">
            {/* Team Details */}
            <div className="space-y-6">
              <h3 className="flex items-center gap-2 text-lg font-semibold text-brand-dark-heading">
                <Users className="h-5 w-5" /> Team Details
              </h3>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <FormField
                  control={form.control}
                  name="teamName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Team Name</FormLabel>
                      <FormControl>
                        <Input placeholder="The Innovators" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="teamSize"
                  render={({ field }) => (
                    <FormItem className="space-y-3">
                      <FormLabel>Team Size</FormLabel>
                      <FormControl>
                        <RadioGroup
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                          className="flex items-center gap-6"
                          name={field.name}
                        >
                          <FormItem className="flex items-center space-x-3 space-y-0">
                            <FormControl>
                              <RadioGroupItem value="3" />
                            </FormControl>
                            <FormLabel className="font-normal">
                              3 Members
                            </FormLabel>
                          </FormItem>
                          <FormItem className="flex items-center space-x-3 space-y-0">
                            <FormControl>
                              <RadioGroupItem value="4" />
                            </FormControl>
                            <FormLabel className="font-normal">
                              4 Members
                            </FormLabel>
                          </FormItem>
                        </RadioGroup>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>

            <Separator />

            {/* Team Lead */}
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-brand-dark-heading">
                Team Lead Details
              </h3>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <FormField
                  control={form.control}
                  name="teamLeadName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Lead's Full Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Jane Smith" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="teamLeadEmail"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Lead's Email</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="jane.smith@example.com"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="teamLeadPhone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Lead's Phone Number</FormLabel>
                      <FormControl>
                        <Input placeholder="9876543210" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="teamLeadTshirtSize"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Lead's T-Shirt Size</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        name={field.name}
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
            </div>
            
            <Separator />

            {/* Payment Verification */}
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-brand-dark-heading">
                Payment Verification
              </h3>
              <p className="text-sm text-muted-foreground">
                Only the Team Leader should make the one-time payment for the entire team and fill these details.
              </p>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <FormField
                  control={form.control}
                  name="transactionId"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Transaction ID</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Enter payment transaction ID"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="paymentScreenshot"
                  render={({ field: { onChange, ...fieldProps } }) => (
                    <FormItem>
                      <FormLabel>Payment Screenshot</FormLabel>
                      <FormControl>
                        <Input
                          type="file"
                          accept="image/*"
                          onChange={(event) => {
                            onChange(
                              event.target.files && event.target.files[0]
                            );
                          }}
                          {...fieldProps}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>

            <Separator />

            {/* Team Members */}
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-brand-dark-heading">
                Team Member Details
              </h3>
              {/* Member 2 */}
              <div className="grid grid-cols-1 gap-x-6 gap-y-4 rounded-md border p-4 md:grid-cols-5">
                <p className="font-medium text-muted-foreground md:col-span-1 md:text-right">
                  Member 2
                </p>
                <div className="md:col-span-4">
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <FormField
                      control={form.control}
                      name="member2Name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Name</FormLabel>
                          <FormControl>
                            <Input placeholder="Member 2 Name" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="member2TshirtSize"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>T-Shirt Size</FormLabel>
                          <Select
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                            name={field.name}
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
                </div>
              </div>

              {/* Member 3 */}
              <div className="grid grid-cols-1 gap-x-6 gap-y-4 rounded-md border p-4 md:grid-cols-5">
                <p className="font-medium text-muted-foreground md:col-span-1 md:text-right">
                  Member 3
                </p>
                <div className="md:col-span-4">
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <FormField
                      control={form.control}
                      name="member3Name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Name</FormLabel>
                          <FormControl>
                            <Input placeholder="Member 3 Name" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="member3TshirtSize"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>T-Shirt Size</FormLabel>
                          <Select
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                            name={field.name}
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
                </div>
              </div>

              {/* Member 4 (Conditional) */}
              {teamSize === '4' && (
                <div className="grid grid-cols-1 gap-x-6 gap-y-4 rounded-md border p-4 md:grid-cols-5">
                  <p className="font-medium text-muted-foreground md:col-span-1 md:text-right">
                    Member 4
                  </p>
                  <div className="md:col-span-4">
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                      <FormField
                        control={form.control}
                        name="member4Name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Name</FormLabel>
                            <FormControl>
                              <Input placeholder="Member 4 Name" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="member4TshirtSize"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>T-Shirt Size</FormLabel>
                            <Select
                              onValueChange={field.onChange}
                              defaultValue={field.value}
                              name={field.name}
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
                  </div>
                </div>
              )}
            </div>

            <Separator className="my-8" />

            {/* Payment Section */}
            <div className="rounded-lg bg-accent/50 p-6">
              <h3 className="mb-2 text-lg font-semibold text-brand-dark-heading">
                Registration Submission
              </h3>
              <p className="mb-4 text-muted-foreground">
                Please review all details before submitting. The total amount that should have been paid is shown below for your reference.
              </p>
              <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm font-medium">
                    Total amount paid:
                  </p>
                  <p className="text-3xl font-bold text-brand-dark-heading">
                    ₹{totalAmount}{' '}
                    <span className="text-base font-normal text-muted-foreground">
                      (₹615 × {teamSize} members) + taxes
                    </span>
                  </p>
                </div>
                <Button
                  type="submit"
                  size="lg"
                  className="w-full sm:w-auto"
                  disabled={isPending}
                >
                  {isPending ? 'Submitting...' : 'Submit Registration'}
                  {!isPending && <ArrowRight />}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </form>
    </Form>
  );
}
