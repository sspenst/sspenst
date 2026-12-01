import { ChevronRightIcon } from '@heroicons/react/20/solid';
import { MusicalNoteIcon } from '@heroicons/react/24/outline';
import { useRouter } from 'next/router';
import React from 'react';
import AutoTheme from './autoTheme';
import { TransitionLink, usePageTransition } from './pageTransition';
import SS from './ss';

export default function Header() {
  const router = useRouter();
  const { phase } = usePageTransition();
  const isMusic = router.pathname === '/music';

  return (
    <header className='headerScrim fixed inset-x-0 top-0 z-50 flex justify-center'>
      <div className='relative flex w-full max-w-2xl items-center justify-between px-4 pt-6 pb-3 sm:px-8 sm:pt-12 sm:pb-4'>
        <div className='flex min-w-0 items-center gap-2 sm:gap-4'>
          <TransitionLink className='shrink-0' href='/'>
            <span className='sr-only'>Home</span>
            <div aria-hidden='true' className='relative flex h-16 w-16 shrink-0 fadeIn'>
              <div
                className='animateSSPath absolute h-full w-full text-transparent stroke-black dark:stroke-white'
                style={{
                  strokeLinecap: 'round',
                  strokeLinejoin: 'round',
                  strokeWidth: 0.4,
                }}
              >
                <SS />
              </div>
            </div>
          </TransitionLink>
          <h1 className='flex min-w-0 flex-wrap items-center gap-x-1 text-base font-medium sm:text-lg fadeIn'>
            <TransitionLink className='whitespace-nowrap' href='/'>Spencer Spenst</TransitionLink>
            <span aria-hidden={!isMusic} className={`inline-flex items-center gap-1 whitespace-nowrap text-xs font-normal text-neutral-500 sm:text-sm ${isMusic ? `pageTransition--right pageTransition--${phase}` : 'invisible'}`}>
              <ChevronRightIcon aria-hidden='true' className='h-4 w-4 shrink-0' />
              Music
            </span>
          </h1>
        </div>
        <div className='flex shrink-0 items-center gap-1 fadeIn'>
          <div aria-hidden={isMusic} className={isMusic ? 'invisible' : `pageTransition--left pageTransition--${phase}`} inert={isMusic}>
            <TransitionLink className='flex rounded-full p-2 text-neutral-500 transition hover:text-black focus-visible:outline-offset-2 dark:hover:text-white' href='/music'>
              <span className='sr-only'>Music</span>
              <MusicalNoteIcon aria-hidden='true' className='h-5 w-5' />
            </TransitionLink>
          </div>
          <AutoTheme />
        </div>
      </div>
    </header>
  );
}
