'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useActionState, useEffect } from 'react';

import {
  hackathonComboSchema,
  TSHIRT_SIZES,
  type HackathonComboFormValues,
} from '@/lib/types';
import type { EventType } from '@/lib/types';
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
import { CheckCircle, Users } from 'lucide-react';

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
      teamLeadCollege: '',
      teamLeadTshirtSize: undefined,
      member2Name: '',
      member2Email: '',
      member2Phone: '',
      member2College: '',
      member2TshirtSize: undefined,
      member3Name: '',
      member3Email: '',
      member3Phone: '',
      member3College: '',
      member3TshirtSize: undefined,
      member4Name: undefined,
      member4Email: undefined,
      member4Phone: undefined,
      member4College: undefined,
      member4TshirtSize: undefined,
      transactionId: '',
    },
  });

  const [state, formAction, isPending] = useActionState(registerForEvent, {
    status: 'idle',
  });
  const { toast } = useToast();

  const teamSize = form.watch('teamSize');

  useEffect(() => {
    if (state.status === 'error') {
      toast({
        variant: 'destructive',
        title: 'Something went wrong',
        description:
          state.message || 'There was an error with your submission.',
      });
    }
  }, [state, toast]);

  useEffect(() => {
    if (teamSize === '3') {
      form.setValue('member4Name', undefined);
      form.setValue('member4Email', undefined);
      form.setValue('member4Phone', undefined);
      form.setValue('member4College', undefined);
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
              {eventType} Registration Form
            </CardTitle>
            <CardDescription>
              Please fill in the details for your team to complete registration.
              {eventType === 'combo' && " All fields are required for each member to register them for the bootcamp."}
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
                          name="teamSize"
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
                  name="teamLeadCollege"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Lead's College Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Vardhaman College of Engineering" {...field} />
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
                        name="teamLeadTshirtSize"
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
                      name="member2Email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email</FormLabel>
                          <FormControl>
                            <Input placeholder="member2@example.com" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                     <FormField
                      control={form.control}
                      name="member2Phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Phone</FormLabel>
                          <FormControl>
                            <Input placeholder="9876543210" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                     <FormField
                      control={form.control}
                      name="member2College"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>College</FormLabel>
                          <FormControl>
                            <Input placeholder="College Name" {...field} />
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
                            name="member2TshirtSize"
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
                      name="member3Email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email</FormLabel>
                          <FormControl>
                            <Input placeholder="member3@example.com" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                     <FormField
                      control={form.control}
                      name="member3Phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Phone</FormLabel>
                          <FormControl>
                            <Input placeholder="9876543210" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                     <FormField
                      control={form.control}
                      name="member3College"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>College</FormLabel>
                          <FormControl>
                            <Input placeholder="College Name" {...field} />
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
                            name="member3TshirtSize"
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
                        name="member4Email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Email</FormLabel>
                            <FormControl>
                              <Input placeholder="member4@example.com" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="member4Phone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Phone</FormLabel>
                            <FormControl>
                              <Input placeholder="9876543210" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="member4College"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>College</FormLabel>
                            <FormControl>
                              <Input placeholder="College Name" {...field} />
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
                              name="member4TshirtSize"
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

            <Separator />
            
            <div className="space-y-6">
               <h3 className="text-lg font-semibold text-brand-dark-heading">
                Payment Details
              </h3>
              <p className="text-sm text-muted-foreground">The Team Lead must enter the Transaction ID for the single payment made for the whole team.</p>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <FormField
                  control={form.control}
                  name="transactionId"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Transaction ID</FormLabel>
                      <FormControl>
                        <Input placeholder="Enter your payment transaction ID" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="paymentScreenshot"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Payment Screenshot</FormLabel>
                      <FormControl>
                        <Input type="file" accept="image/*" {...form.register("paymentScreenshot")} />
                      </FormControl>
                      <FormDescription className="text-xs space-y-1 mt-2">
                        <p>The screenshot must be less than 1MB.</p>
                        <p>If your image is larger, you can{' '}
                          <a href="https://www.iloveimg.com/compress-image" target="_blank" rel="noopener noreferrer" className="text-primary underline">
                            compress it here
                          </a>.
                        </p>
                        <p className="font-bold text-destructive">
                          IMPORTANT: Images larger than 1MB will cause a server error.
                        </p>
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>

            <div className="flex justify-end pt-6">
                <Button
                  type="submit"
                  size="lg"
                  className="w-full sm:w-auto"
                  disabled={isPending}
                >
                  {isPending ? 'Submitting...' : 'Submit Registration'}
                  {!isPending && <CheckCircle />}
                </Button>
            </div>
          </CardContent>
        </Card>
      </form>
    </Form>
  );
}
