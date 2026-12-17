import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

const paths = {
  logo:"M4 10v4m4-8v12m4-15v18m4-15v12m4-8v4", compass:"M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Zm4-14-2 6-6 2 2-6 6-2Z", layers:"m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5", chat:"M21 11.5a8.5 8.5 0 0 1-8.5 8.5H4l1.5-3A8.5 8.5 0 1 1 21 11.5Z", users:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2m20 0v-2a4 4 0 0 0-3-4m-3-12a4 4 0 0 1 0 8M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z", mic:"M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Zm7 9v1a7 7 0 0 1-14 0v-1m7 8v3", mute:"m3 3 18 18M9 9v3a3 3 0 0 0 5 2m1-4V5a3 3 0 0 0-5.9-.6M5 11v1a7 7 0 0 0 12 5m2-5v-1m-7 8v3", crown:"m2 7 5 4 5-7 5 7 5-4-2 12H4L2 7Z", arrow:"M5 12h14m-6-6 6 6-6 6", chevron:"m9 18 6-6-6-6", down:"m6 9 6 6 6-6", exit:"M10 17l5-5-5-5m5 5H2m10-9h7a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-7", hand:"M7 12V6a1.5 1.5 0 0 1 3 0v5-7a1.5 1.5 0 0 1 3 0v7-6a1.5 1.5 0 0 1 3 0v7-4a1.5 1.5 0 0 1 3 0v7a7 7 0 0 1-7 7h-1a6 6 0 0 1-5-3l-3-4a1.6 1.6 0 0 1 2.5-2L7 15", smile:"M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM8 14s1 3 4 3 4-3 4-3M8.5 9h.01m7 0h.01", music:"M9 18V5l11-2v13M9 18a3 2 0 1 1-6 0 3 2 0 0 1 6 0Zm11-2a3 2 0 1 1-6 0 3 2 0 0 1 6 0Z", expand:"M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5", search:"M21 21l-5-5m2-5a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z", sort:"M4 7h16M7 12h10m-7 5h4", plus:"M12 5v14M5 12h14", send:"m22 2-7 20-4-9-9-4 20-7Zm0 0L11 13", gift:"M3 8h18v4H3zm2 4v9h14v-9M12 8v13m0-13H8a3 3 0 1 1 3-3l1 3Zm0 0h4a3 3 0 1 0-3-3l-1 3Z", settings:"m4 7 16 0M4 17h16M8 4v6m8 4v6", globe:"M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM2 12h20m-10-10c5 5 5 15 0 20-5-5-5-15 0-20Z", refresh:"M20 7v5h-5m5 0a8 8 0 1 0-2 6", close:"m6 6 12 12M18 6 6 18", more:"M5 12h.01M12 12h.01M19 12h.01", bolt:"m13 2-9 12h7l-1 8 10-12h-7l1-8Z", game:"M5 5h14l3 12a2 2 0 0 1-3 2l-4-4H9l-4 4a2 2 0 0 1-3-2L5 5Zm2 5h5m-2.5-2.5v5m7-2h.01m3 1h.01", info:"M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Zm-10-1v6m0-10h.01", pin:"M12 22s7-7 7-13a7 7 0 0 0-14 0c0 6 7 13 7 13Zm0-10a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z", check:"m4 12 5 5L20 6", moon:"M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11Z",
};
type IconName = keyof typeof paths;
const lime = "text-[#c7fa63]";
const muted = "text-[#a1a7af]";
const border = "border-[#292d34]";
const input = `h-11 min-w-0 rounded-lg border ${border} bg-[#14171b] px-3 text-sm placeholder:text-[#a1a7af]`;
const panel = `rounded-xl border ${border} bg-[#14171b]`;
function Icon({name, size=19}: {name:IconName; size?:number}) {
  return <svg aria-hidden="true" width={size} height={size} className="shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]}/></svg>;
}
function Button({children, icon, tone="plain", onClick, type="button"}:{children:ReactNode;icon?:IconName;tone?:string;onClick?:()=>void;type?:"button"|"submit"}) {
  const tones:Record<string,string>={plain:`border ${border} bg-[#1a1e23] text-[#e5e8ed] hover:bg-[#272c33]`,lime:"bg-[#c7fa63] text-[#151c0a] hover:bg-[#d9ff92]",blue:"bg-[#a2d8ff] text-[#0b2336] hover:bg-[#c3e7ff]",gold:"bg-[#f5cf74] text-[#2a1b06] hover:bg-[#ffe3a0]",red:"border border-[#65363f] bg-[#321f26] text-[#ff9fa8] hover:bg-[#49252e]"};
  return <button type={type} onClick={onClick} className={`inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-lg px-3.5 text-sm font-bold ${tones[tone]}`}>{icon&&<Icon name={icon} size={17}/>} {children}</button>;
}
function Tool({icon,label,onClick,active,children}:{icon:IconName; label:string;onClick:()=>void;active?:boolean;children?:ReactNode}) {
  return <button type="button" aria-label={label} title={label} aria-pressed={active} onClick={onClick} className={`relative grid size-11 shrink-0 cursor-pointer place-items-center rounded-lg transition-colors ${active?"bg-[#24301a] text-[#c7fa63]":"text-[#afb5bd] hover:bg-[#262b31] hover:text-white"}`}><Icon name={icon}/>{children}</button>;
}
function Chip({children, kind="neutral"}:{children:ReactNode;kind?:string}) {
  const colors:Record<string,string>={neutral:"border-[#33383e] bg-[#22262c] text-[#c6cbd2]",lime:"border-[#455830] bg-[#222d1a] text-[#c7fa63]",gold:"border-[#5b492a] bg-[#332918] text-[#f5d481]",blue:"border-[#365568] bg-[#1d2b38] text-[#a2d8ff]"};
  return <span className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-1 text-xs font-bold whitespace-nowrap ${colors[kind]}`}>{children}</span>;
}
const people=[
  {name:"새벽",handle:"새벽",color:"#a9ed61",bg:"#263a25",hair:"#252433",skin:"#eeb487",look:0},
  {name:"윤슬",handle:"물빛윤슬",color:"#b4a2ff",bg:"#302745",hair:"#45305d",skin:"#f1c3aa",look:1},
  {name:"두부",handle:"말랑두부",color:"#f5bc83",bg:"#483229",hair:"#8d552f",skin:"#f1bd89",look:2},
  {name:"모카",handle:"모카한잔",color:"#ed9fc3",bg:"#442638",hair:"#54223c",skin:"#e9ad89",look:3},
  {name:"하람",handle:"바람하람",color:"#8bcafd",bg:"#22374a",hair:"#262e4b",skin:"#e4a77c",look:4},
  {name:"단비",handle:"여름단비",color:"#f5d47f",bg:"#433722",hair:"#713a26",skin:"#f4bb96",look:5},
  {name:"노을",handle:"저녁노을",color:"#a4ead6",bg:"#214138",hair:"#254b48",skin:"#de9d74",look:6},
  {name:"별밤",handle:"별이빛나는밤",color:"#d7a3f2",bg:"#322844",hair:"#43345f",skin:"#e9b9a2",look:7},
];
type Person=typeof people[number];
function Avatar({p, className=""}:{p:Person;className?:string}) {
  return <svg aria-hidden="true" viewBox="0 0 100 100" className={`rounded-full ${className}`} style={{background:p.bg}}>
    <path d="M6 100V83l8-12 22-7h28l22 7 8 12v17" fill={p.color}/><path d="m63 65 23 6 8 12v17H71l-2-23" fill="#10121d" opacity=".3"/><path d="m36 64 14 17 14-17 5 12-10 24H41L30 76Z" fill="#232934"/><path d="M41 60h18v11l-9 8-9-8" fill={p.skin}/>
    <path d="M26 26 61 20l14 10v29L63 69H37L26 59Z" fill={p.skin}/><path d="m63 25 12 5v29L63 69Z" fill="#5b2c2d" opacity=".25"/>
    {p.look%3===0?<><path d="m23 43-2-19 10-12 20-5 20 6 10 12-3 17-10-1-5-16-12 7-11-1-12 10Z" fill={p.hair}/><path d="m25 24 12-11 18-3 13 6-19 2-15 9" fill="#fff" opacity=".14"/></>:p.look%3===1?<path d="M20 54V27L29 15l21-6 21 6 10 13v31l-9 8-6-12V31l-20 8-13-3v20l-6 10Z" fill={p.hair}/>:<path d="M22 48V25l12-13h31l15 12v19l-10 3-5-15-18 8-13-6-4 16Z" fill={p.hair}/>}
    <path d="M36 46h6v8h-6zm19 0h6v8h-6z" fill="#211b25"/><path d="M45 59h9l-2 3h-5Z" fill="#7e433b"/>
    {p.look===0&&<><path d="M21 43v-9a29 29 0 0 1 58 0v9" fill="none" stroke="#0f1319" strokeWidth="5"/><path d="M18 41h11v17H18zm54 0h11v17H72z" fill="#171b25"/><path d="M19 44h3v11h-3zm60 0h3v11h-3z" fill={p.color}/><path d="M74 55v5H62" stroke="#171b25" strokeWidth="3" fill="none"/></>}
  </svg>;
}
type Room={id:number;name:string; tag:string; age:string; desc:string; count:number; icon:IconName; color:string};
const categories=["수다 떨기","토론","새로운 친구들","로스팅","게임","롤플레이","재능쇼","경품 이벤트"];
const initial:Room[]=[
  {id:1,name:"새벽 감성 통방",tag:"수다 떨기",age:"18+",desc:"늦은 밤, 조용히 이야기 나누는 공간이에요. 처음 오신 분도 편하게 인사해 주세요!",count:8,icon:"moon",color:"#c7fa63"},
  {id:2,name:"한 판만 더",tag:"게임",age:"16–17",desc:"같이 게임하고 웃을 친구를 찾아요.",count:6,icon:"game",color:"#a2d8ff"},
  {id:3,name:"낯가림 없는 모임",tag:"새로운 친구들",age:"18+",desc:"어색함은 잠깐, 반가움은 오래.",count:5,icon:"users",color:"#c7b4ff"},
  {id:4,name:"오늘의 한 소절",tag:"재능쇼",age:"16–17",desc:"좋아하는 노래를 한 소절씩 불러요.",count:4,icon:"music",color:"#f5cf74"},
];
const seed=[{p:1,text:"다들 안녕하세요! 오늘도 들으러 왔어요.",time:"오후 11:24"},{p:2,text:"오늘 분위기 좋다. 선곡 너무 좋아요!",time:"오후 11:25"},{p:3,text:"반가워요! 저는 조용히 듣고 있을게요.",time:"오후 11:26"}];
const clock=()=>new Intl.DateTimeFormat("ko-KR",{hour:"numeric",minute:"2-digit"}).format(new Date());
const glow="border border-transparent bg-[linear-gradient(#13171a,#13171a)_padding-box,conic-gradient(from_var(--ring-angle),#292f34_0%,#292f34_72%,#7ba147_91%,#292f34_100%)_border-box] animate-[orbit_14s_linear_infinite]";
function Dialog({title,close,children}:{title:string;close:()=>void;children:ReactNode}) {
  const ref=useRef<HTMLDialogElement>(null);
  useEffect(()=>{const d=ref.current; d?.showModal();return ()=>d?.close()},[]);
  return <dialog ref={ref} aria-labelledby="dialog-title" onCancel={e=>{e.preventDefault();close()}} onClick={e=>{if(e.target===e.currentTarget)close()}} className={`fixed inset-0 m-auto max-h-[90dvh] w-[min(92vw,460px)] overflow-auto rounded-2xl p-0 text-[#f2f4f5] backdrop:bg-black/75 ${glow}`}><div className="p-5 sm:p-6"><div className="mb-4 flex items-center justify-between gap-2"><h2 id="dialog-title" className="text-xl font-black">{title}</h2><Tool icon="close" label="닫기" onClick={close}/></div>{children}</div></dialog>;
}
function StageArt(){
  return <svg aria-hidden="true" viewBox="0 0 780 330" preserveAspectRatio="xMidYMid slice" className="pointer-events-none absolute inset-0 size-full">
    <defs><pattern id="grid" width="34" height="34" patternUnits="userSpaceOnUse"><path d="M34 0H0v34" fill="none" stroke="#aacf78" strokeOpacity=".10"/></pattern><radialGradient id="aura"><stop stopColor="#546e32" stopOpacity=".5"/><stop offset="1" stopColor="#13171a" stopOpacity="0"/></radialGradient><radialGradient id="gridFade"><stop stopColor="white"/><stop offset="1" stopColor="white" stopOpacity="0"/></radialGradient><mask id="gridMask"><rect width="780" height="330" fill="url(#gridFade)"/></mask></defs>
    <ellipse cx="390" cy="160" rx="350" ry="190" fill="url(#aura)"/><rect x="0" y="0" width="780" height="330" fill="url(#grid)" mask="url(#gridMask)"/>
    <g fill="none" stroke="#a5cf6b"><ellipse cx="390" cy="237" rx="281" ry="47" opacity=".16"/><ellipse cx="390" cy="237" rx="225" ry="36" opacity=".24"/><ellipse cx="390" cy="237" rx="167" ry="26" opacity=".35"/><ellipse cx="390" cy="237" rx="110" ry="18" opacity=".27"/><path d="M128 135h10m-5-5v10m489 22h10m-5-5v10M237 81h8m-4-4v8m317 18h8m-4-4v8" opacity=".6"/></g>
    <g fill="#bfe88c"><circle cx="192" cy="190" r="2" opacity=".6"/><circle cx="589" cy="206" r="2" opacity=".5"/><circle cx="520" cy="137" r="2" opacity=".5"/><circle cx="268" cy="154" r="1.5" opacity=".7"/></g>
  </svg>;
}
const titles:Record<string,string>={age:"연령대 선택",filter:"필터",language:"언어 및 서버 종류",create:"새 서버 만들기",invite:"친구 초대",sponsor:"서버 후원",reaction:"리액션 보내기",music:"음악 및 미디어",person:"사용자 메뉴",role:"역할 변경",note:"코멘트 추가",gift:"로벅스 기부",profile:"사용자 프로필",leave:"통방 나가기",options:"추가 옵션",share:"통방 공유"};
export default function App() {
  const [view,setView]=useState("room"),[rooms,setRooms]=useState(initial),[room,setRoom]=useState(initial[0]),[modal,setModal]=useState(""),[query,setQuery]=useState(""),[tab,setTab]=useState("발견하기"),[age,setAge]=useState(""),[tags,setTags]=useState<string[]>([]),[draftTags,setDraftTags]=useState<string[]>([]),[kind,setKind]=useState("공개 서버"),[draftKind,setDraftKind]=useState(kind);
  const [selected,setSelected]=useState(0),[removed,setRemoved]=useState<number[]>([]),[roles,setRoles]=useState<Record<number,string>>({}),[notes,setNotes]=useState<Record<number,string>>({}),[draft,setDraft]=useState(""),[formTag,setFormTag]=useState(categories[0]);
  const [mutedMic,setMutedMic]=useState(false),[hand,setHand]=useState(false),[music,setMusic]=useState(false),[expanded,setExpanded]=useState(false),[userQuery,setUserQuery]=useState(""),[sorted,setSorted]=useState(false),[messages,setMessages]=useState(seed),[message,setMessage]=useState(""),[toast,setToast]=useState(""),[seconds,setSeconds]=useState(778);
  const chatRef=useRef<HTMLDivElement>(null);
  useEffect(()=>{const timer=setInterval(()=>setSeconds(s=>s+1),1000);return()=>clearInterval(timer)},[]);
  useEffect(()=>{if(!toast)return;const timer=setTimeout(()=>setToast(""),3200);return()=>clearTimeout(timer)},[toast]);
  const close=()=>setModal("");
  const open=(name:string)=>{setDraft(name==="note"?(notes[selected]||""):"");if(name==="filter")setDraftTags(tags);if(name==="language")setDraftKind(kind);setModal(name)};
  const notify=(text:string)=>{close();setToast(text)};
  const addChat=(text:string)=>{setMessages(m=>[...m,{p:0,text,time:clock()}]);requestAnimationFrame(()=>{if(chatRef.current)chatRef.current.scrollTop=chatRef.current.scrollHeight})};
  const join=(r:Room)=>{setRoom(r);setView("room");setSeconds(0);setRemoved([]);setRoles({});setHand(false);setMessages(r.id===1?seed:[]);setMessage("");setUserQuery("");setExpanded(false);close();window.scrollTo(0,0)};
  const activePeople=(room.id<=4?people.slice(0,room.count):[people[0]]).map((p,i)=>({p,i})).filter(({i})=>!removed.includes(i));
  const filteredPeople=activePeople.filter(({p})=>`${p.name} ${p.handle}`.includes(userQuery.trim())).sort((a,b)=>sorted?a.p.name.localeCompare(b.p.name,"ko"):a.i-b.i);
  const visibleRooms=rooms.filter(r=>(!age||r.age===age)&&(!tags.length||tags.includes(r.tag))&&(tab==="발견하기"||tab==="인기"||r.tag===tab)&&`${r.name} ${r.tag} ${r.desc}`.includes(query.trim())).sort((a,b)=>tab==="인기"?b.count-a.count:b.id-a.id);
  const person=people[selected];
  const openPerson=(i:number)=>{setSelected(i);open("person")};
  const nav=(next:string)=>{setView(next);window.scrollTo(0,0)};
  const textField=(placeholder:string)=><input autoFocus required aria-label={placeholder} placeholder={placeholder} value={draft} maxLength={80} onChange={e=>setDraft(e.target.value)} className={`${input} w-full`}/>;
  const actions:{icon:IconName;label:string;fn:()=>void;active?:boolean}[]=[
    {icon:mutedMic?"mute":"mic",label:mutedMic?"마이크 켜기":"마이크 끄기",fn:()=>setMutedMic(!mutedMic),active:!mutedMic},
    {icon:"hand",label:hand?"손 내리기":"손들기",fn:()=>{setHand(!hand);setToast(hand?"손을 내렸어요.":"손을 들었어요.")},active:hand},
    {icon:"users",label:"친구 초대",fn:()=>open("invite")},{icon:"smile",label:"리액션",fn:()=>open("reaction")},{icon:"music",label:"음악",fn:()=>open("music"),active:music},{icon:"send",label:"공유",fn:()=>open("share")},{icon:"expand",label:expanded?"확장 닫기":"무대 확장",fn:()=>setExpanded(!expanded),active:expanded},
  ];
  return <div className="min-h-dvh bg-[#0d0f12] text-[#f1f3f5]" onPointerMove={e=>{if(e.pointerType==="mouse"){e.currentTarget.style.setProperty("--mouse-x",`${e.clientX}px`);e.currentTarget.style.setProperty("--mouse-y",`${e.clientY}px`)}}}>
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(320px_circle_at_var(--mouse-x,-400px)_var(--mouse-y,-400px),#a7e65d0e,transparent_90%)]"/>
    <header className={`relative z-10 flex min-h-[69px] flex-wrap items-center justify-between gap-2 border-b ${border} bg-[#101216] px-3 sm:px-6`}>
      <div className="flex items-center gap-3 sm:gap-7">
        <button onClick={()=>nav("room")} className="flex min-h-11 cursor-pointer items-center gap-2.5 font-black tracking-tight"><span className="grid size-9 place-items-center rounded-[10px] bg-[#c7fa63] text-[#17210a]"><Icon name="logo" size={23}/></span><span className="text-lg">파동<span className={lime}>.</span></span></button>
        <div className={`hidden h-6 border-l ${border} sm:block`}/>
        <nav aria-label="화면 이동" className="flex items-center gap-1 sm:gap-3">{[["room","내 통방"],["lobby","서버 탐색"]].map(([key,label])=><button key={key} aria-current={view===key?"page":undefined} onClick={()=>nav(key)} className={`min-h-11 cursor-pointer rounded-md px-2 text-sm font-bold sm:px-3 ${view===key?"bg-[#222a1b] text-[#c7fa63]":muted}`}>{label}</button>)}</nav>
      </div>
      <div className="flex items-center gap-2 sm:gap-3"><span className="hidden sm:inline-flex"><Chip kind="lime"><span className="size-1.5 rounded-full bg-[#c7fa63]"/>{view==="room"?"음성 연결됨":"탐색 중"}</Chip></span><Tool icon="settings" label="서버 설정" onClick={()=>open("language")}/><button onClick={()=>{setSelected(0);open("profile")}} aria-label="내 프로필" className="grid size-11 cursor-pointer place-items-center"><Avatar p={people[0]} className="size-8 border border-[#526a39]"/></button></div>
    </header>
    <div className="relative mx-auto flex min-h-[calc(100dvh-69px)] max-w-[1760px] flex-col md:flex-row">
      <aside aria-label="빠른 도구" className={`flex shrink-0 items-center justify-between gap-1 border-b ${border} bg-[#101216] p-2 md:w-[70px] md:flex-col md:border-r md:border-b-0 md:py-5`}>
        <div className="flex items-center gap-1 md:flex-col md:gap-3">
          <Tool icon="game" label="로블록스 메뉴" onClick={()=>open("options")}/>
          <Tool icon="logo" label="내 통방" active={view==="room"} onClick={()=>nav("room")}/>
          <Tool icon="compass" label="서버 탐색" active={view==="lobby"} onClick={()=>nav("lobby")}/>
          <Tool icon={mutedMic?"mute":"mic"} label={mutedMic?"마이크 켜기":"마이크 끄기"} onClick={()=>setMutedMic(!mutedMic)}/>
          <Tool icon="layers" label="구성 요소" active={view==="kit"} onClick={()=>nav("kit")}/>
        </div>
        <div className="flex items-center gap-1 md:sticky md:bottom-4 md:flex-col"><Tool icon="chat" label="채팅으로 이동" onClick={()=>{nav("room");requestAnimationFrame(()=>document.getElementById("chat-input")?.focus())}}/><Tool icon="exit" label="통방 나가기" onClick={()=>open("leave")}/></div>
      </aside>
      {view==="room"&&<div className={`min-w-0 flex-1 ${expanded?"":"xl:grid xl:grid-cols-[minmax(0,1fr)_338px] 2xl:grid-cols-[minmax(0,1fr)_365px]"}`}>
        <main className="min-w-0 px-4 pt-5 pb-6 sm:px-7 sm:pt-6">
          <div className={`mb-4 flex items-center gap-2 text-sm ${muted}`}><button onClick={()=>nav("lobby")} className="min-h-11 cursor-pointer hover:text-white">서버 탐색</button><Icon name="chevron" size={13}/><span className="font-bold text-[#e4e7eb]">음성 통방</span></div>
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div><div className="mb-2 flex gap-2"><Chip kind="lime"><span className="size-1.5 rounded-full bg-[#c7fa63]"/>실시간</Chip><Chip>{room.tag}</Chip><Chip>{room.age}</Chip></div><h1 className="text-[clamp(1.85rem,4vw,2.65rem)] leading-tight font-black tracking-[-.055em]">{room.name}</h1><p className={`mt-1.5 text-sm ${muted}`}>@{room.name.replaceAll(" ","")} <span className="mx-1.5">·</span> 한국어 서버</p></div>
            <Button icon="exit" tone="red" onClick={()=>open("leave")}>나가기</Button>
          </div>
          <section aria-label="음성 무대" className={`relative isolate flex min-h-[372px] flex-col items-center justify-between overflow-hidden rounded-2xl px-3 pt-4 pb-4 sm:px-5 ${glow}`}>
            <StageArt/>
            <div className="relative flex w-full items-center justify-between gap-2"><span className={`flex items-center gap-2 text-sm font-bold ${lime}`}><Icon name="logo" size={18}/> 음성 무대</span><Chip><Icon name="users" size={14}/> {activePeople.length}명 접속 중</Chip></div>
            <div className="relative flex flex-col items-center py-4">
              <button onClick={()=>openPerson(0)} aria-label={`${people[0].name} 사용자 메뉴`} className="relative cursor-pointer rounded-full">
                <span className="grid size-[122px] place-items-center rounded-full border border-[#abdf64] bg-[#263721] shadow-[0_0_38px_#a3eb4c3d] sm:size-[132px]"><Avatar p={people[0]} className="size-[106px] sm:size-[114px]"/></span>
                <span className="absolute -right-1 -top-1 grid size-8 place-items-center rounded-full border border-[#685329] bg-[#332818] text-[#f5cf74]"><Icon name="crown" size={16}/></span>
                <span className={`absolute right-0 bottom-0 grid size-8 place-items-center rounded-full border-[3px] border-[#202822] ${mutedMic?"bg-[#ff9fa8]":"bg-[#c7fa63]"} text-[#192013]`}><Icon name={mutedMic?"mute":"mic"} size={14}/></span>
              </button>
              <div className="mt-3 flex items-center gap-2"><strong className="text-xl font-black">{people[0].name}</strong><Chip kind="gold"><Icon name="crown" size={12}/> 호스트</Chip></div>
              <div className={`mt-1 flex items-center gap-2 text-sm ${muted}`}><span>@{people[0].handle}</span><span>·</span><span className={mutedMic?"text-[#ff9fa8]":lime}>{mutedMic?"음소거":"말하는 중"}</span></div>
              <span aria-label="통화 시간" className="mt-2 rounded-md border border-[#3a4733] bg-[#161d16] px-2 py-0.5 font-mono text-xs text-[#c5d8b3]">{String(Math.floor(seconds/60)).padStart(2,"0")}:{String(seconds%60).padStart(2,"0")}</span>
            </div>
            <div className={`relative flex max-w-full flex-wrap justify-center gap-0.5 rounded-xl border ${border} bg-[#111418] p-1.5 sm:gap-1.5`}>{actions.map(a=><Tool key={a.icon} icon={a.icon} label={a.label} active={a.active} onClick={a.fn}/>)}</div>
          </section>
          <section aria-labelledby="people-heading" className="mt-6">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2"><h2 id="people-heading" className="flex items-center gap-2 text-lg font-black"><Icon name="users"/> 접속 중인 사람 <span className={`text-sm ${lime}`}>{activePeople.length}명</span></h2><div className="flex min-w-0 items-center gap-2"><label className="relative min-w-0"><span className={`pointer-events-none absolute top-3.5 left-3 ${muted}`}><Icon name="search" size={16}/></span><input aria-label="사용자 검색" placeholder="사용자 검색" value={userQuery} onChange={e=>setUserQuery(e.target.value)} className={`${input} w-36 pl-9 sm:w-44`}/></label><div className={panel}><Tool icon="sort" label={sorted?"입장순으로 정렬":"가나다순으로 정렬"} active={sorted} onClick={()=>setSorted(!sorted)}/></div></div></div>
            {filteredPeople.length?<div className="grid grid-cols-2 gap-2 sm:grid-cols-3 xl:grid-cols-4">{filteredPeople.map(({p,i})=><button key={i} aria-label={`${p.name} 사용자 메뉴`} onClick={()=>openPerson(i)} className={`flex min-w-0 cursor-pointer items-center gap-2 p-2.5 text-left hover:bg-[#20252a] ${panel}`}><Avatar p={p} className="size-9 shrink-0"/><span className="min-w-0 flex-1"><strong className="block truncate text-sm">{p.name}</strong><span className={`block truncate text-sm ${muted}`}>{i===0?"호스트":roles[i]||"관객"}</span></span><span className={i===0&&!mutedMic?lime:muted}><Icon name={i===0&&!mutedMic?"mic":"mute"} size={15}/></span></button>)}</div>:<p className={`${panel} p-5 text-sm ${muted}`}>검색 결과가 없어요.</p>}
          </section>
        </main>
        {!expanded&&<aside aria-label="통방 정보와 채팅" className={`flex min-w-0 flex-col border-t ${border} bg-[#101216] px-4 py-5 sm:px-5 xl:border-t-0 xl:border-l xl:pt-7`}>
          <h2 className="mb-4 flex items-center gap-2 text-base font-black"><span className={lime}><Icon name="info" size={19}/></span> 통방 정보</h2>
          <div className={`${panel} p-4`}><h3 className="text-sm font-bold">방 소개</h3><p className={`mt-2 text-sm leading-relaxed ${muted}`}>{room.desc}</p><div className="mt-3 flex flex-wrap gap-2"><Chip>#{room.tag}</Chip><Chip>#한국어</Chip></div></div>
          <div className={`mt-3 flex gap-3 border-l-2 border-l-[#a8c76c] p-3.5 ${panel}`}><Avatar p={people[0]} className="size-8 shrink-0"/><div><div className="flex flex-wrap items-center gap-2"><strong className="text-sm">새벽</strong><span className="text-xs font-bold text-[#f5cf74]">호스트 안내</span></div><p className={`mt-1 text-sm leading-relaxed ${muted}`}>서로 존중하면서 편하게 이야기해요. 말하고 싶으면 손을 들어주세요!</p></div></div>
          <div className="mt-3 grid [&>button]:w-full"><Button icon="users" tone="blue" onClick={()=>open("invite")}>친구 초대</Button></div>
          <button onClick={()=>open("sponsor")} className={`${panel} mt-3 flex min-h-[65px] cursor-pointer items-center gap-3 border-[#413725] bg-[#1d1913] p-2.5 text-left hover:bg-[#2a2116]`}><span className="grid size-9 shrink-0 place-items-center rounded-lg bg-[#332819] text-[#f5cf74]"><Icon name="bolt"/></span><span className="min-w-0 flex-1"><strong className="block text-sm text-[#f5cf74]">서버 후원</strong><span className={`text-sm ${muted}`}>후원으로 서버 노출 높이기</span></span><Icon name="chevron" size={16}/></button>
          <section className={`mt-5 flex min-h-[250px] flex-1 flex-col border-t ${border} pt-4`}>
            <h2 className="flex items-center gap-2 text-base font-black"><span className={lime}><Icon name="chat" size={18}/></span> 실시간 채팅</h2>
            <div aria-live="polite" ref={chatRef} className="my-3 flex max-h-[250px] min-h-[130px] flex-1 flex-col gap-3 overflow-y-auto pr-1">
              {!messages.length&&<p className={`text-sm ${muted}`}>첫 인사를 남겨 보세요.</p>}
              {messages.map((m,i)=><div key={i} className="flex gap-2.5"><Avatar p={people[m.p]} className="mt-0.5 size-7 shrink-0"/><div className="min-w-0"><div className="flex flex-wrap items-baseline gap-x-2"><strong className="text-sm" style={{color:people[m.p].color}}>{people[m.p].name}</strong><time className={`text-xs ${muted}`}>{m.time}</time></div><p className="text-sm leading-relaxed break-words text-[#d3d7dc]">{m.text}</p></div></div>)}
            </div>
            <form onSubmit={e=>{e.preventDefault();if(message.trim()){addChat(message.trim());setMessage("")}}} className="mt-auto flex gap-2"><input id="chat-input" aria-label="메시지 입력" placeholder="메시지를 입력하세요" className={`${input} w-full`} maxLength={200} value={message} onChange={e=>setMessage(e.target.value)}/><button title="전송" aria-label="메시지 전송" className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-lg bg-[#c7fa63] text-[#18200d] hover:bg-[#d9ff92]"><Icon name="send" size={18}/></button></form>
          </section>
        </aside>}
      </div>}
      {view==="lobby"&&<main className="min-w-0 flex-1 p-4 sm:p-8">
        <div className={`relative isolate overflow-hidden rounded-2xl p-5 sm:p-9 ${glow}`}><StageArt/><div className="relative"><Chip kind="lime"><Icon name="compass" size={14}/> 서버 탐색</Chip><h1 className="mt-3 text-3xl font-black tracking-tight sm:text-5xl">지금, 어디서 이야기할까요?</h1><p className={`mt-3 text-sm ${muted}`}>마음에 드는 통방에 들어가거나, 나만의 서버를 열어 보세요.</p><div className="mt-5"><Button icon="plus" tone="gold" onClick={()=>open("create")}>새 서버</Button></div></div></div>
        <div className="my-5 flex flex-wrap items-center gap-2"><label className="relative min-w-[150px] flex-1"><span className={`absolute top-3.5 left-3 ${muted}`}><Icon name="search" size={16}/></span><input aria-label="서버 검색" placeholder="서버 이름이나 카테고리 검색" className={`${input} w-full pl-9`} value={query} onChange={e=>setQuery(e.target.value)}/></label><div className="flex flex-wrap items-center gap-2"><Button icon="users" onClick={()=>open("age")}>{age||"연령대"}</Button><Button icon="settings" onClick={()=>open("filter")}>필터{tags.length?` ${tags.length}`:""}</Button><div className={panel}><Tool icon="globe" label="언어 및 서버 종류" onClick={()=>open("language")}/></div><div className={panel}><Tool icon="refresh" label="새로고침" onClick={()=>{setRooms([...rooms]);setToast("서버 목록을 새로고침했어요.")}}/></div></div></div>
        <nav aria-label="서버 카테고리" className="mb-5 flex flex-wrap gap-2">{["발견하기","인기",...categories].map(t=><button key={t} aria-pressed={tab===t} onClick={()=>setTab(t)} className={`min-h-11 cursor-pointer rounded-lg border px-3 text-sm font-bold ${tab===t?"border-[#637f3d] bg-[#25321b] text-[#c7fa63]":`${border} bg-[#15181d] ${muted}`}`}>{t}</button>)}</nav>
        {visibleRooms.length?<div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{visibleRooms.map(r=><article key={r.id} className={`flex flex-col gap-3 rounded-xl p-4 ${glow}`}><span className="grid size-11 place-items-center rounded-xl border border-[#3b4248] bg-[#20242a]" style={{color:r.color}}><Icon name={r.icon} size={22}/></span><div className="flex flex-wrap gap-2"><Chip>{r.tag}</Chip><Chip>{r.age}</Chip></div><h2 className="text-lg font-black">{r.name}</h2><p className={`flex-1 text-sm ${muted}`}>{r.desc}</p><div className="flex flex-wrap items-center justify-between gap-2"><span className={`flex items-center gap-2 text-sm ${muted}`}><Icon name="users" size={16}/>{r.count}명</span><Button icon="arrow" tone="lime" onClick={()=>join(r)}>가입</Button></div></article>)}</div>:<div className={`${panel} grid justify-items-center gap-3 p-7 text-center`}><Icon name="search" size={25}/><h2 className="text-lg font-black">조건에 맞는 서버가 없어요</h2><p className={`text-sm ${muted}`}>검색 조건을 바꾸거나 직접 서버를 만들어 보세요.</p><Button onClick={()=>{setQuery("");setTags([]);setAge("");setTab("발견하기")}}>검색 조건 초기화</Button></div>}
        <div className={`${panel} mt-5 flex flex-wrap items-center justify-between gap-3 p-4`}><div><h2 className="font-black">원하는 통방이 없나요?</h2><p className={`text-sm ${muted}`}>친구들과 함께할 새 공간을 만들어 보세요.</p></div><Button icon="plus" tone="gold" onClick={()=>open("create")}>서버 만들기</Button></div>
      </main>}
      {view==="kit"&&<main className="min-w-0 flex-1 p-4 sm:p-8"><Chip kind="lime">디자인 가이드</Chip><h1 className="mt-3 text-3xl font-black">구성 요소 모아보기</h1><p className={`mt-2 text-sm ${muted}`}>화면과 팝업에서 반복해 사용하는 구성 요소와 상태예요.</p><div className="mt-6 grid gap-4 lg:grid-cols-2">
        <section className={`${panel} p-5`}><h2 className="mb-3 font-black">버튼과 태그</h2><div className="flex flex-wrap gap-2"><Button tone="blue" onClick={()=>open("invite")}>친구 초대</Button><Button tone="lime" onClick={()=>open("filter")}>저장</Button><Button tone="red" onClick={()=>open("leave")}>나가기</Button><Button tone="gold" onClick={()=>open("create")}>새 서버</Button></div><div className="mt-3 flex flex-wrap gap-2"><Chip kind="lime">실시간</Chip><Chip kind="gold"><Icon name="crown" size={12}/> 호스트</Chip><Chip kind="blue">새로운 친구들</Chip></div></section>
        <section className={`${panel} p-5`}><h2 className="mb-3 font-black">팝업과 사용자 카드</h2><div className="flex flex-wrap gap-2">{["age","filter","language"].map(k=><Button key={k} onClick={()=>open(k)}>{titles[k]}</Button>)}<Button onClick={()=>openPerson(0)}>사용자 메뉴</Button></div><button onClick={()=>openPerson(0)} className={`${panel} mt-3 flex min-h-11 cursor-pointer items-center gap-2 px-3 text-sm`}><Avatar p={people[0]} className="size-7"/> 새벽 <Chip kind="gold">호스트</Chip></button></section>
        <section className={`rounded-xl p-5 ${glow}`}><h2 className="mb-2 font-black">회전하는 테두리와 스포트라이트</h2><p className={`text-sm leading-relaxed ${muted}`}>빛은 테두리를 따라 14초에 한 바퀴 돌아요. 포인터 조명은 콘텐츠 뒤에만 비쳐요. 움직임 줄이기가 켜져 있으면 테두리는 정지 상태로 보여요.</p></section>
      </div></main>}
    </div>
    {toast&&<div role="status" className={`fixed bottom-4 left-1/2 z-20 w-max max-w-[90vw] -translate-x-1/2 rounded-xl border border-[#496039] bg-[#202b19] px-4 py-3 text-sm font-bold ${lime}`}>{toast}</div>}
    {modal&&<Dialog title={titles[modal]||"빠른 메뉴"} close={close}>
      {modal==="age"&&<><p className={`mb-4 text-sm ${muted}`}>비슷한 나이대의 사람들과 편하게 대화할 수 있어요.</p><div className="grid grid-cols-2 gap-2">{["16–17","18+"].map(a=><Button key={a} tone={age===a?"lime":"blue"} onClick={()=>{setAge(a);close()}}>{a}</Button>)}</div><div className="mt-3"><Button onClick={()=>{setAge("");close()}}>모든 연령대</Button></div></>}
      {modal==="filter"&&<><h3 className="mb-3 text-sm font-bold">카테고리</h3><div className="flex flex-wrap gap-2">{categories.map(t=><button aria-pressed={draftTags.includes(t)} key={t} onClick={()=>setDraftTags(d=>d.includes(t)?d.filter(x=>x!==t):[...d,t])} className={`min-h-11 cursor-pointer rounded-lg border px-3 text-sm font-bold ${draftTags.includes(t)?"border-[#769d44] bg-[#26351b] text-[#c7fa63]":`${border} ${muted}`}`}>{t}</button>)}</div><div className="mt-5 flex justify-end"><Button icon="check" tone="lime" onClick={()=>{setTags(draftTags);close()}}>변경 사항 저장</Button></div></>}
      {modal==="language"&&<><p className={`mb-3 text-sm ${muted}`}>새로 만드는 한국어 서버의 종류를 선택해 주세요.</p><div className="grid gap-2">{["공개 서버","친구 전용 서버","초대 전용 서버"].map(k=><label key={k} className={`${panel} flex min-h-11 cursor-pointer items-center gap-3 px-3 text-sm`}><input type="radio" name="kind" checked={draftKind===k} onChange={()=>setDraftKind(k)} className="accent-[#c7fa63]"/>한국어 · {k}</label>)}</div><div className="mt-5 flex justify-end gap-2"><Button tone="red" onClick={close}>취소</Button><Button tone="lime" onClick={()=>{setKind(draftKind);notify(`한국어 · ${draftKind}로 설정했어요.`)}}>확인</Button></div></>}
      {modal==="create"&&<form className="grid gap-3" onSubmit={e=>{e.preventDefault();if(!draft.trim())return;const r:Room={id:Date.now(),name:draft.trim(),tag:formTag,age:age||"18+",desc:`한국어 · ${kind}에서 함께 이야기해요.`,count:1,icon:"logo",color:"#c7fa63"};setRooms(prev=>[...prev,r]);join(r);setToast("새 서버를 만들었어요.")}}>{textField("서버 이름")}<label className="grid gap-1 text-sm">카테고리<select className={input} value={formTag} onChange={e=>setFormTag(e.target.value)}>{categories.map(c=><option key={c}>{c}</option>)}</select></label><div className="flex justify-end gap-2"><Button tone="red" onClick={close}>취소</Button><Button tone="lime" type="submit">서버 만들기</Button></div></form>}
      {(modal==="person"||modal==="profile")&&<><button onClick={()=>open("profile")} className={`${panel} mb-3 flex w-full cursor-pointer items-center gap-3 p-3 text-left`}><Avatar p={person} className="size-12"/><span><strong className="block">{person.name}</strong><span className={`text-sm ${muted}`}>@{person.handle}{modal==="person"?" · 클릭해 프로필 보기":""}</span></span></button>{modal==="profile"?<p className={`text-sm ${muted}`}>{notes[selected]||"아직 코멘트가 없어요."}</p>:<div className="grid gap-2">{selected!==0&&<Button icon="mute" tone="red" onClick={()=>{setRoles(r=>({...r,[selected]:"관객"}));notify(`${person.name}님을 관객으로 옮겼어요.`)}}>스피커 제거</Button>}<Button icon="users" onClick={()=>open("role")}>역할 변경</Button><Button icon="chat" onClick={()=>open("note")}>코멘트 추가</Button><Button icon="gift" tone="lime" onClick={()=>open("gift")}>로벅스 기부</Button><Button icon="more" onClick={()=>open("options")}>추가 옵션</Button></div>}</>}
      {modal==="role"&&<div className="grid gap-2">{(selected===0?["호스트"]:["스피커","관객"]).map(role=><Button key={role} onClick={()=>{setRoles(r=>({...r,[selected]:role}));notify(`${person.name}님의 역할을 ${role}(으)로 설정했어요.`)}}>{role}</Button>)}</div>}
      {(modal==="invite"||modal==="note")&&<form onSubmit={e=>{e.preventDefault();if(!draft.trim())return;if(modal==="note"){setNotes(n=>({...n,[selected]:draft.trim()}));notify("코멘트를 저장했어요.")}else notify(`${draft.trim()}님에게 초대장을 보내는 화면을 체험했어요.`)}} className="grid gap-3">{textField(modal==="note"?"코멘트 입력":"친구 닉네임 입력")}<Button type="submit" tone={modal==="note"?"lime":"blue"}>{modal==="note"?"저장":"초대 보내기"}</Button></form>}
      {(modal==="gift"||modal==="sponsor")&&<><p className={`mb-4 text-sm ${muted}`}>{modal==="gift"?`${person.name}님에게 보낼 로벅스를 선택해 주세요.`:"후원으로 탐색 목록에서 통방을 더 잘 보이게 할 수 있어요."} 실제 결제는 진행되지 않아요.</p><div className="flex flex-wrap gap-2">{[10,50,100].map(n=><Button key={n} tone="lime" onClick={()=>notify(`${n} 로벅스 ${modal==="gift"?"기부":"후원"}를 체험했어요.`)}>{n} 로벅스</Button>)}</div></>}
      {modal==="reaction"&&<div className="flex flex-wrap gap-2">{["박수","좋아요","웃음","응원"].map(r=><Button key={r} onClick={()=>{addChat(`${r} 리액션을 보냈어요.`);close()}}>{r}</Button>)}</div>}
      {modal==="music"&&<><p className={`mb-4 text-sm ${muted}`}>음악 상태를 전환해 볼 수 있어요. 실제 오디오는 재생되지 않아요.</p><Button tone="lime" icon="music" onClick={()=>{setMusic(!music);notify(music?"음악을 껐어요.":"음악을 켰어요.")}}>{music?"음악 끄기":"음악 켜기"}</Button></>}
      {modal==="leave"&&<><p className={`mb-4 text-sm ${muted}`}>통방에서 나가 서버 탐색으로 돌아갈까요?</p><div className="flex justify-end gap-2"><Button onClick={close}>계속 듣기</Button><Button tone="red" onClick={()=>{nav("lobby");setHand(false);setMutedMic(true);close()}}>나가기</Button></div></>}
      {modal==="share"&&<><p className={`mb-4 text-sm ${muted}`}>통방 이름을 복사해서 친구에게 알려 주세요.</p><Button tone="blue" onClick={async()=>{try{await navigator.clipboard.writeText(room.name);notify("통방 이름을 복사했어요.")}catch{setToast("복사할 수 없어요.");close()}}}>통방 이름 복사</Button></>}
      {modal==="options"&&<div className="grid gap-2"><Button onClick={()=>{nav("lobby");close()}}>서버 이동</Button><Button onClick={()=>open("language")}>서버 설정</Button><Button onClick={()=>{nav("kit");close()}}>구성 요소 보기</Button></div>}
    </Dialog>}
  </div>;
}
