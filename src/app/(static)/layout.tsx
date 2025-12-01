'use client'
import React, {ReactNode} from 'react';
// import Button from "@/components/Buttons/Button";
import {useRouter} from "next/navigation";
import {FullBrandLogo} from "@/app/components/ui/Icons/BrandLogo";

const StaticLayout = ({children}: { children: ReactNode }) => {
    const {push} = useRouter()
    return (
        <main className="flex-1 flex flex-col min-h-screen relative bg-white">
            <header
                className="py-4 pt-4 lg:pt-4 lg:px-8 border-neutral-200 border-b sticky top-0 z-40 flex items-center justify-center">
                <div className="flex items-center justify-between w-full lg:max-w-6xl mx-auto">

                    <div className='flex items-center gap-12'>
                        <div className="">
                            <FullBrandLogo size={'130'}/>
                        </div>
                    </div>

                    {/*<div className="flex lg:gap-4 gap-2">*/}
                    {/*    <Button variant="secondary" size="md" text="Log in" className='min-w-24'*/}
                    {/*            onClick={() => push('/login')}/>*/}
                    {/*    <Button variant="primary" size="md" text="Sign up" className='min-w-24'*/}
                    {/*            onClick={() => push('/signup')}/>*/}
                    {/*</div>*/}
                </div>
            </header>
            <div
                className="flex-1 overflow-auto pb-8 mb-6 pt-4 lex items-center justify-between w-full lg:max-w-6xl mx-auto">
                {children}
            </div>

        </main>

    );
};

export default StaticLayout;
