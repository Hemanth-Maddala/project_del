import { motion } from 'framer-motion'
import { MessageCircleHeart } from 'lucide-react'
import { journeyImage } from '../../assets/images'
import NextButton from '../NextButton'

const COUPLE_IMAGE = journeyImage

const MESSAGES = [
  { sender: 'her', text: 'Hi Boss', time: '12:00 AM' },
  { sender: 'him', text: 'Hi Papa, Eroju entho telusaa?', time: '12:01 AM' },
  { sender: 'her', text: 'Telidhu...', time: '12:02 AM' },
  { 
    sender: 'him', 
    text: 'Na Papa Birthday Telusaa! \n\nWish You Many More Happy Returns Of The Day PAPA 🩵 \nI LOVE YOU PAPA 😘', 
    time: '12:03 AM' 
  },
  { 
    sender: 'him', 
    text: 'Ekkada nunchi start cheyali ardham kavatledhu... Sariga lekapothe em anukoku okay naa? E birthday nunchi happy gaa vundu. Evari gurinchi pattinchukoku, ni life ni ishtam.', 
    time: '12:03 AM' 
  },
  { 
    sender: 'him', 
    text: 'College hostel lo vuntunnav, idhi niku 2nd chance... 2nd life lantidhi. Manchi ga chaduvuko, manchi job techuko, Aunty ni jagratha ga chusuko. Nenu nithone vunta, ekkadiki velliponu. Don’t worry, anni baguntai.', 
    time: '12:04 AM' 
  },
  { 
    sender: 'him', 
    text: 'Ninnu pondadam lo nenu odipoyanu emo kani, ninnu preminchadam lo nenu eppudu odiponu. Naa antha gaa ninnu evaru premincharu. Nenu message cheyakunda vunda vachu kani, ni gurinchi alochinchakunda okka roju kuda ledhu. \n\nNuvu normal ganee nak gurthu vastu vuntav.. edhi nuvu namavu but vinni... Alcohol tagite anni marchipotaru ani antaru kani adhi enthoo taggina taravata ekina taravata nunchi inka ekuva gaa gurthuku vastavu andukee ah time lo message chestu vuntaa... Love chestuna sarey cheyatledhu anatu vundadam entha kastamoo telusa papa niku... Nak telusu... Endhku ala vundalsi vastundhoo.. nikee ardham avutadhi le:) .. Okati Chepana "She cried for him in front of me.. And i am holding an OCEAN in my eyes for Her" Ardham avutadhi ane anukuntuna mari niku edhi... Epudu chepedhi niku already apudooo okasari chepa but malli chepali ani vundhi soo cheptuna.... Nenu ninnu oka 4 days varikee love cheyagalanu papa.. 1.Spring 2.Summer 3.Autumn 4.Winter ... Ledhu ledhu papa 3 days matramee love chesta 1.Yesterday 2.Today 3.Tomorrow.. ledhu only 2 days matramee papaa 1.Day 2.Night.. Ledhuu oka roju chalu emo kadhaa papa 1.Everyday... Okavellaa nuvu nannu entha love chestunav ani adigavu anuko - normal ga ite na dagira reasons ledhu answer ledhu diniki kani cheptuna see.. Apudu 3 vishyaluu chepthaa.. 1.Sun - Solar system lo pedha star sun itee na Jeevitham ah pedha star nuvee.. Sun rays valla moon ki vellugu vaste - Ni rakathoo na Jeevitham lo vunna oka velithi poendhi.. Apati varuku inaa nuvee na love -- Sun for the morning - Moon for the night And you forever..  2.Moon - Sun vunapudu nuvu nannu chusukovadaniki.. Moon vunapudu nenu ninnu chusukovadanikii - 3.Nuvee apatiki nakee.. Nuvu na life lo peace ani anukuntunaa.. ahhh Peace laga vuntava.. Ah Peacefulness ni nuvu nak estava papa \n\nOnce Again, Happy Birthday PAPA! 😘', 
    time: '12:05 AM' 
  },
  { sender: 'her', text: 'Thank You So Much Boss! 😘', time: '12:06 AM' },
  { sender: 'him', text: 'Ni gurinchi okati chepana? 😏❤️', time: '12:07 AM' },
  { sender: 'her', text: 'Chepu boss ❤️', time: '12:07 AM' },
  { sender: 'him', text: 'Telusukovali ani vundhaaa papa? ❤️', time: '12:08 AM' },
  { sender: 'her', text: 'Avunu chala exciting ga vundhi boss, chepu suspense tho sampaku nannu!', time: '12:08 AM' },
  { sender: 'him', text: 'Chepestuna ithe... ❤️', time: '12:09 AM' },
  { sender: 'her', text: 'Haa chepu boss', time: '12:10 AM' },
  { 
    sender: 'him', 
    text: 'Ennalu emiyavoo...\nAdikunaa dakunavooo...\nEvalee intha andham ga...\nNa kantlo padavoo...\n\nPunamiloo putuntavoo...\nVennela ni peru antavoo 🌙...\nAlchipalo mutyam lagaa...\nSvachyam gaa merishavoo ❤️', 
    time: '12:11 AM' 
  },
  { sender: 'her', text: 'Vammoooo Venky nuveee naaa... Nuvu naa kosamaaa? Siggestundhi venky 🙈', time: '12:12 AM' },
  { sender: 'him', text: 'Mamulugaa vundadhu manatho 😏.. Effects pedite ela vuntadhi tattukolevu ❤️', time: '12:13 AM' },
  { sender: 'her', text: 'Avunu venky 🥹', time: '12:14 AM' },
];

export default function Page3Journey({ onNext }) {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col items-center px-1 sm:px-4">
      <MessageCircleHeart className="mb-3 h-10 w-10 text-blush-400" />

      <h1 className="text-center font-display text-3xl font-semibold text-cream sm:text-5xl">
        Our Journey So Far
      </h1>

      <p className="mt-2 text-center font-script text-xl text-rose-soft sm:text-2xl">
        Every Message, Every Memory
      </p>

      <div className="mt-8 grid w-full gap-6 lg:mt-10 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,24rem)] lg:gap-8">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="flex max-h-[42rem] min-h-[28rem] flex-col overflow-hidden rounded-2xl border border-wine-600/30 bg-cream-light shadow-xl shadow-black/30 lg:max-h-[36rem]"
        >
          <div className="border-b border-wine-600/15 bg-wine-800 px-5 py-4">
            <h2 className="font-display text-lg font-semibold text-cream">Birthday Wishes...♥</h2>
            <p className="text-sm text-rose-soft">Our sweetest conversation</p>
          </div>

          <div className="flex-1 space-y-4 overflow-y-auto bg-cream/50 p-5">
            {MESSAGES.map((msg, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + i * 0.1 }}
                className={`flex ${msg.sender === 'him' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-3 shadow-sm ${
                    msg.sender === 'him'
                      ? 'rounded-br-md bg-linear-to-br from-wine-700 to-wine-900 text-cream-light'
                      : 'rounded-bl-md border border-wine-600/10 bg-white text-wine-800'
                  }`}
                >
                  <p className="text-sm leading-relaxed">{msg.text}</p>
                  <p
                    className={`mt-1 text-right text-xs ${
                      msg.sender === 'him' ? 'text-cream/60' : 'text-wine-600/60'
                    }`}
                  >
                    {msg.time}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="relative hidden lg:block"
        >
          <div className="sticky top-8 overflow-hidden rounded-2xl border-2 border-wine-600/50 shadow-2xl shadow-black/40">
            <img
              src={COUPLE_IMAGE}
              alt="Us together"
              className="h-[36rem] w-full object-contain bg-wine-950/10"
            />
            <div className="absolute inset-0 bg-linear-to-t from-wine-950/70 via-transparent to-transparent" />
            <p className="absolute bottom-4 left-0 w-full text-center font-script text-3xl text-cream drop-shadow-lg">
              Together, always
            </p>
          </div>
        </motion.div>

        <div className="relative overflow-hidden rounded-2xl border-2 border-wine-600/50 shadow-xl lg:hidden">
          <img
            src={COUPLE_IMAGE}
            alt="Us together"
            className="h-[clamp(18rem,60vh,30rem)] w-full object-contain bg-wine-950/10"
          />
          <div className="absolute inset-0 bg-linear-to-t from-wine-950/70 via-transparent to-transparent" />
          <p className="absolute bottom-4 left-0 w-full text-center font-script text-3xl text-cream drop-shadow-lg">
            Together, always
          </p>
        </div>
      </div>

      <NextButton onClick={onNext} />
    </div>
  )
}
