'use client';

import { Button } from '@/components/website/ui/button';
import { Input } from '@/components/website/ui/input';
import useNewsLetter from '@/hooks/useNewsLetter';
import { useState, type FormEvent } from 'react';

export default function NewsletterForm() {
  const [subscribe, response] = useNewsLetter();
  const [pending, setPending] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;

    const email = String(new FormData(event.currentTarget).get('email') || '');
    setPending(true);
    setSubmitted(false);
    await subscribe({ email });
    setPending(false);
    setSubmitted(true);
  }

  return (
    <form onSubmit={submit} className='mt-3 max-w-sm'>
      <div className='flex gap-2'>
        <Input
          aria-label='Email for the newsletter'
          type='email'
          name='email'
          autoComplete='email'
          placeholder='Email address'
          className='min-w-0'
          required
        />
        <Button type='submit' variant='solid' disabled={pending}>
          {pending ? 'Joining…' : 'Subscribe'}
        </Button>
      </div>
      <p role='status' className='mt-1 text-sm text-muted-foreground'>
        {submitted &&
          (response?.status === 204 ? 'You’re subscribed.' : 'Couldn’t subscribe. Please try again.')}
      </p>
    </form>
  );
}
