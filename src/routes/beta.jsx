import { createFileRoute } from '@tanstack/react-router';
import Markdown from 'react-markdown';

export const Route = createFileRoute('/beta')({
    component: RouteComponent,
});

function RouteComponent() {
    return (
        <>
            <main className="flex flex-col px-6 gap-6  py-24 justify-center items-center bg-[#095d30] bg-gray-900 text-gray-400 ">
                {' '}
                <div className="flex flex-col gap-4">
                    {' '}
                    <h3 className="font-heading text-4xl font-normal tracking-normal text-gray-200 leading-tighter">Reason 4: Own your data’s permanence and digital presence. </h3>
                    <p className="font-para text-lg leading-normal">The self-custodial nature of Cardano accounts (wallets) is powerful for proving full ownership of your digital presence. By the technical nature of a wallet, there is no platform, company, organization or individual which can deny your account and the permanent digital assets (NFTs) it contains. Owning and verifying your (creative) identity in the digital landscape and keeping your data unchanged across generations may prove to become immensely valuable. As we enter the age where fake data is cheap to generate and flood the internet, owning your data’s truth may become valuable in a way we have yet to explore. Your voice of immutable truth may prove to become a valuable source to future generations attempting to dis-entangle the fake from the real. Where huge efforts are made to verify if a van-Gogh painting is real, to establish its value our digital interactions may soon also fall into this realm. Moments put you in control for such a reality. </p>
                </div>
                <div className="flex flex-col gap-4">
                    {' '}
                    <h3 className="font-heading text-4xl font-normal tracking-normal text-gray-200 leading-tighter"> Reason 5: Moments give platform governance power.</h3>
                    <p className="font-para text-lg leading-normal">The world is heading to an AI integrated future where data, energy and computer-chips will become the backbone of power and value. We can’t all product energy and computing chips, but we can all take more control of our data. To turn the AI Cambrian explosion into a success for everyone, including you, start taking control of your data. Start owning your digital legacy. Start owning your Moment.</p>
                </div>
            </main>
        </>
    );
}
