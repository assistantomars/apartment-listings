import React, { useState } from 'react';
import {
    Bullets,
    Callout,
    Caption,
    ChoiceRow,
    Closing,
    CopyButton,
    FileButton,
    FileCard,
    Group,
    Header,
    Heading,
    Link,
    NavLink,
    Paragraph,
    Photos,
    Route,
    Routes,
    Text,
    TextField,
    useLocalState,
} from '@instinct/files';
import livingPhoto from './photos/living.jpg';
import kitchenPhoto from './photos/kitchen.jpg';
import balconyPhoto from './photos/balcony.jpg';
import bedroomPhoto from './photos/bedroom.jpg';

type Listing = {
    id: string;
    number: number;
    title: string;
    neighborhood: string;
    area: number;
    rooms: number;
    baths: number;
    floor: number;
    price: number;
    phone: string;
    description: string;
    photo: string;
    mine?: boolean;
};

const seeds: Listing[] = [
    {
        id: 'seed-1',
        number: 1,
        title: 'شقة 120 متر في المعادي',
        neighborhood: 'المعادي',
        area: 120,
        rooms: 3,
        baths: 2,
        floor: 4,
        price: 2950000,
        phone: '0100 000 0001',
        description: 'تشطيب سوبر لوكس، فيو مفتوح على شارع هادي، وقريبة من مترو المعادي. المطبخ أمريكي والشقة فيها عداد كهربا ومياه مستقل.',
        photo: livingPhoto,
    },
    {
        id: 'seed-2',
        number: 2,
        title: 'شقة 145 متر في التجمع الخامس',
        neighborhood: 'القاهرة الجديدة',
        area: 145,
        rooms: 3,
        baths: 3,
        floor: 2,
        price: 4300000,
        phone: '0100 000 0002',
        description: 'جوّه كمبوند فيه أمن 24 ساعة وجراج وحديقة مشتركة. الشقة على البحرية ومطبخها كبير.',
        photo: kitchenPhoto,
    },
    {
        id: 'seed-3',
        number: 3,
        title: 'شقة 95 متر في الشيخ زايد',
        neighborhood: 'الشيخ زايد',
        area: 95,
        rooms: 2,
        baths: 2,
        floor: 3,
        price: 3150000,
        phone: '0100 000 0003',
        description: 'بلكونة واسعة على شارع مليان شجر، وقريبة من مول العرب. الشقة مفروشة جزئيًا.',
        photo: balconyPhoto,
    },
    {
        id: 'seed-4',
        number: 4,
        title: 'شقة 170 متر في سموحة',
        neighborhood: 'الإسكندرية',
        area: 170,
        rooms: 4,
        baths: 2,
        floor: 5,
        price: 3800000,
        phone: '0100 000 0004',
        description: 'دور أخير بسطح مستقل، وغرفة ماستر بحمام. قريبة من الترام وشارع فوزي معاذ.',
        photo: bedroomPhoto,
    },
];

const money = (value: number) => `${new Intl.NumberFormat('en-US').format(value)} ج.م`;

const roomsText = (rooms: number) => (rooms === 1 ? 'غرفة واحدة' : rooms === 2 ? 'غرفتان' : `${rooms} غرف`);
const bathsText = (baths: number) => (baths === 1 ? 'حمام' : baths === 2 ? 'حمامان' : `${baths} حمام`);
const floorText = (floor: number) => (floor === 0 ? 'الدور الأرضي' : `الدور ${floor}`);

const hoodOptions = (listings: Listing[]) => {
    const names: string[] = [];
    listings.forEach((listing) => {
        if (!names.includes(listing.neighborhood)) names.push(listing.neighborhood);
    });
    return [{ value: 'all', label: 'كل الأحياء' }, ...names.map((name) => ({ value: name, label: name }))];
};

function ListingCard({ listing }: { listing: Listing }) {
    return <article className="flat-card">
        {listing.photo
            ? <Photos label={`صورة توضيحية لشقة في ${listing.neighborhood}`} items={[{ src: listing.photo, alt: `صورة توضيحية لغرفة في شقة ${listing.area} متر في ${listing.neighborhood}` }]} />
            : <div className="flat-noimg">من غير صورة</div>}
        <div className="flat-card-head">
            <span className="flat-num">{listing.number}</span>
            <Text><Heading sub={`${listing.neighborhood}${listing.mine ? ' · شقتك' : ''}`}>{listing.title}</Heading></Text>
        </div>
        <p className="flat-price">{money(listing.price)}</p>
        <p className="flat-specs">
            <span className="flat-spec">{listing.area} متر</span>
            <span className="flat-spec">{roomsText(listing.rooms)}</span>
            <span className="flat-spec">{bathsText(listing.baths)}</span>
            <span className="flat-spec">{floorText(listing.floor)}</span>
        </p>
        <Paragraph>{listing.description}</Paragraph>
        <div className="flat-contact">
            <span className="flat-phone" dir="ltr">{listing.phone}</span>
            <CopyButton text={listing.phone} label="انسخ الرقم" compact />
        </div>
    </article>;
}

function Browse({ listings }: { listings: Listing[] }) {
    const [query, setQuery] = useState('');
    const [hood, setHood] = useState('all');
    const [rooms, setRooms] = useState('all');
    const [maxPrice, setMaxPrice] = useState('all');

    const hoods = hoodOptions(listings);
    const visible = listings.filter((listing) => {
        if (hood !== 'all' && listing.neighborhood !== hood) return false;
        if (rooms !== 'all') {
            if (rooms === '4') {
                if (listing.rooms < 4) return false;
            } else if (listing.rooms !== Number(rooms)) return false;
        }
        if (maxPrice !== 'all' && listing.price > Number(maxPrice)) return false;
        const text = query.trim().toLowerCase();
        if (text) {
            const hay = `${listing.title} ${listing.neighborhood} ${listing.description}`.toLowerCase();
            if (!hay.includes(text)) return false;
        }
        return true;
    });

    const filtersOn = query.trim() !== '' || hood !== 'all' || rooms !== 'all' || maxPrice !== 'all';
    const clear = () => { setQuery(''); setHood('all'); setRooms('all'); setMaxPrice('all'); };

    return <>
        <Group label="دور على شقة" heading>
            <div className="flat-filters">
            <TextField label="بحث" value={query} onChange={setQuery} />
            <ChoiceRow label="الحي" options={hoods} value={hood} onChange={setHood} />
            <ChoiceRow label="الغرف" options={[{ value: 'all', label: 'الكل' }, { value: '2', label: '2' }, { value: '3', label: '3' }, { value: '4', label: '4 وأكتر' }]} value={rooms} onChange={setRooms} />
            <ChoiceRow label="أقصى سعر" options={[{ value: 'all', label: 'الكل' }, { value: '3500000', label: '3.5 مليون' }, { value: '4000000', label: '4 مليون' }, { value: '4500000', label: '4.5 مليون' }]} value={maxPrice} onChange={setMaxPrice} />
            <p className="flat-count">ظاهر {visible.length} من {listings.length} شقة{filtersOn ? ' بعد الفلترة' : ''}</p>
            {filtersOn && <FileButton variant="ghost" compact onClick={clear}>امسح الفلاتر</FileButton>}
            </div>
        </Group>

        {visible.length === 0
            ? <Callout title="مفيش شقق مطابقة" tone="note">جرب تشيل فلتر أو تغيّر الحي.</Callout>
            : <div className="flat-grid">{visible.map((listing) => <ListingCard key={listing.id} listing={listing} />)}</div>}

        <Group label="عشان تنزل كمنصة حقيقية" heading>
            <Bullets items={[
                'سيرفر وقاعدة بيانات، عشان كل الناس تشوف نفس الإعلانات.',
                'حسابات للمالكين والمشترين، وتسجيل دخول.',
                'رفع صور من الموبايل، ومراجعة الإعلان قبل ما ينشر.',
                'بحث على الخريطة وحفظ الشقق اللي تعجبك.',
            ]} />
        </Group>
    </>;
}

const emptyForm = {
    title: '', neighborhood: '', area: '', rooms: '', baths: '', floor: '', price: '', phone: '', description: '',
};

function Post({ listings, onPublish, savedMessage }: { listings: Listing[]; onPublish: (listing: Listing) => void; savedMessage: string }) {
    const [form, setForm] = useState(emptyForm);
    const [error, setError] = useState('');
    const [published, setPublished] = useState<Listing | null>(null);
    const set = (key: keyof typeof emptyForm) => (value: string) => setForm((current) => ({ ...current, [key]: value }));

    const submit = () => {
        const missing: string[] = [];
        if (!form.title.trim()) missing.push('عنوان الإعلان');
        if (!form.neighborhood.trim()) missing.push('الحي');
        if (!form.area.trim()) missing.push('المساحة');
        if (!form.rooms.trim()) missing.push('عدد الغرف');
        if (!form.price.trim()) missing.push('السعر');
        if (!form.phone.trim()) missing.push('رقم الموبايل');
        if (missing.length > 0) {
            setError(`ناقص: ${missing.join('، ')}.`);
            return;
        }
        const area = Number(form.area.replace(/[^\d.]/g, ''));
        const price = Number(form.price.replace(/[^\d.]/g, ''));
        if (!Number.isFinite(area) || area <= 0 || !Number.isFinite(price) || price <= 0) {
            setError('المساحة والسعر لازم يكونوا أرقام.');
            return;
        }
        const nextNumber = listings.reduce((high, listing) => Math.max(high, listing.number), 0) + 1;
        const listing: Listing = {
            id: `mine-${Date.now()}`,
            number: nextNumber,
            title: form.title.trim(),
            neighborhood: form.neighborhood.trim(),
            area,
            rooms: Number(form.rooms.replace(/[^\d]/g, '')) || 1,
            baths: Number(form.baths.replace(/[^\d]/g, '')) || 1,
            floor: Number(form.floor.replace(/[^\d]/g, '')) || 0,
            price,
            phone: form.phone.trim(),
            description: form.description.trim() || 'من غير وصف.',
            photo: '',
            mine: true,
        };
        onPublish(listing);
        setPublished(listing);
        setForm(emptyForm);
        setError('');
    };

    if (published) {
        return <>
            <Group label="تم النشر" heading>
                <Callout title="شقتك نزلت في القائمة" tone="note">
                    رقمها {published.number}. هتلاقيها فوق في صفحة الشقق.
                </Callout>
                <Link className="file-button is-compact" data-variant="secondary" to="/">شوفها في القائمة</Link>
                {savedMessage ? <Caption>{savedMessage}</Caption> : null}
            </Group>
            <div className="flat-single"><ListingCard listing={published} /></div>
            <Group label="عندك شقة تانية؟" heading>
                <FileButton variant="secondary" onClick={() => setPublished(null)}>انشر شقة تانية</FileButton>
            </Group>
        </>;
    }

    return <>
        <Group label="بيانات الشقة" heading>
            <div className="flat-form" onKeyDown={(event) => { if (event.key === 'Enter') submit(); }}>
                <TextField label="عنوان الإعلان" value={form.title} onChange={set('title')} />
                <TextField label="الحي" value={form.neighborhood} onChange={set('neighborhood')} />
                <TextField label="المساحة (متر)" value={form.area} onChange={set('area')} />
                <TextField label="عدد الغرف" value={form.rooms} onChange={set('rooms')} />
                <TextField label="عدد الحمامات" value={form.baths} onChange={set('baths')} />
                <TextField label="الدور" value={form.floor} onChange={set('floor')} />
                <TextField label="السعر (جنيه)" value={form.price} onChange={set('price')} />
                <TextField label="رقم الموبايل" value={form.phone} onChange={set('phone')} />
            </div>
            <TextField label="وصف قصير للشقة" value={form.description} onChange={set('description')} />
            <FileButton variant="primary" onClick={submit}>انشر الشقة</FileButton>
            {error !== '' && <p className="flat-error" role="status">{error}</p>}
            {savedMessage ? <Caption>{savedMessage}</Caption> : null}
        </Group>
        <Callout title="دي نسخة تجريبية" tone="warning">
            الشقة اللي تنشرها بتتحفظ على الجهاز اللي أنت فاتح منه الصفحة، ومش بيشوفها حد تاني. رفع الصور هييجي في النسخة الحقيقية.
        </Callout>
    </>;
}

export function App() {
    const [mine, setMine, saved] = useLocalState('flat-mine.v1', []);
    const myListings: Listing[] = Array.isArray(mine) ? mine : [];
    const listings: Listing[] = [...myListings, ...seeds];
    const publish = (listing: Listing) => {
        if (!saved.ready) return;
        setMine([...myListings, listing]);
    };

    return <FileCard lang="ar" dir="rtl">
        <Header
            title="شقق للبيع"
            fact={`${listings.length} شقق معروضة`}
            intro="صاحب الشقة ينشر شقته بالسعر والمساحة والوصف، والمشتري يدور بالحي أو بعدد الغرف ويوصل لصاحب الشقة على طول. جرّب تنشر شقة من صفحة انشر شقتك وشوفها بتنزل في القائمة."
        />
        <nav className="file-nav" aria-label="صفحات المنصة"><NavLink to="/" end>الشقق</NavLink><NavLink to="/post">انشر شقتك</NavLink></nav>
        <Routes>
            <Route path="/" element={<Browse listings={listings} />} />
            <Route path="/post" element={<Post listings={listings} onPublish={publish} savedMessage={String(saved.message ?? '')} />} />
        </Routes>
        <Closing>الشقق الأربعة والأسعار والأرقام والصور دي تجريبية للعرض بس، مش إعلانات حقيقية. الصور توضيحية.</Closing>
    </FileCard>;
}
