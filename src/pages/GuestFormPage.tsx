import React from 'react'
import weddingImg from '../assets/ONE06847 (2).jpg'

export function GuestFormPage() {
  const [step, setStep] = React.useState(1)
  const [searchResult, setSearchResult] = React.useState<any>(null)
  const [searchLoading, setSearchLoading] = React.useState(false)
  const [guestName, setGuestName] = React.useState('')
  const [guestType, setGuestType] = React.useState('')
  const [attendance, setAttendance] = React.useState('')
  const [guestCount, setGuestCount] = React.useState('')
  const [childSeatCount, setChildSeatCount] = React.useState('')
  const [invitationType, setInvitationType] = React.useState('')
  const [address, setAddress] = React.useState('')
  const [contact, setContact] = React.useState('')
  const [mealType, setMealType] = React.useState('葷食')
  const [message, setMessage] = React.useState('')
  const [searchName, setSearchName] = React.useState('')
  const [modalOpen, setModalOpen] = React.useState(false)
  const [modalMessage, setModalMessage] = React.useState('')
  const [submitLoading, setSubmitLoading] = React.useState(false)
  const isSelected = (value: string, currentValue: string) => value === currentValue

  const optionClass = (selected: boolean) =>
    `border ${selected ? 'border-[#A63D52]' : 'border-[#b3b3b3]'} py-3 w-full mr-2 flex items-center justify-start px-4 rounded-2xl`

  const radioOuterClass = (selected: boolean) =>
    `border ${selected ? 'border-[#A63D52]' : 'border-[#b3b3b3]'} w-4 h-4 rounded-full flex items-center justify-center mr-3`

  const radioInnerClass = (selected: boolean) =>
    `w-3 h-3 rounded-full ${selected ? 'bg-[#A63D52]' : 'bg-transparent'}`

  const optionTextClass = (selected: boolean) =>
    `${selected ? 'text-[#A63D52]' : 'text-[#b3b3b3]'} font-bold`
  const scrollToHeight = (height: number) => {
  window.scrollTo({
    top: height,
    behavior: 'smooth',
  })
}
  const confirmRows = [
    { label: '賓客姓名', value: guestName || '未填寫' },
    { label: '親友身份', value: guestType },
    { label: '是否出席', value: attendance },
    { label: '出席人數', value: guestCount ? `${guestCount} 位` : '未填寫' },
    { label: '兒童椅數量', value: childSeatCount ? `${childSeatCount} 張` : '0 張' },
    {
      label: '喜帖方式',
      value:
        invitationType === 'mail'
          ? '想要電子'
          : invitationType === 'card'
            ? '想要紙本'
            : invitationType === 'both'
              ? '紙本跟電子都想要'
              : '未選擇',
    },
    { label: '寄送地址', value: address || '未填寫' },
    { label: '信箱或 Line ID', value: contact || '未填寫' },
    { label: '餐點', value: mealType },
    { label: '想對新人說的話', value: message || '未填寫' },
  ]
    const validateStep2 = () => {
    if (!guestName.trim()) {
        setModalMessage('請填寫賓客姓名')
        setModalOpen(true)
        return false
    }

    if (!guestType) {
        setModalMessage('請選擇親友身份')
        setModalOpen(true)
        return false
    }

    if (!attendance) {
        setModalMessage('請選擇是否出席')
        setModalOpen(true)
        return false
    }

    if ( attendance === '我一定到場見證幸福！' && (Number(guestCount) <= 0 || !guestCount)) {
        setModalMessage('請填寫正確的出席人數')
        setModalOpen(true)
        return false
    }

    if (attendance === '我一定到場見證幸福！' && !invitationType) {
        setModalMessage('請選擇喜帖方式')
        setModalOpen(true)
        return false
    }

    if (attendance === '我一定到場見證幸福！' && !contact.trim()) {
        setModalMessage('請填寫信箱或 Line ID')
        setModalOpen(true)
        return false
    }

    if (!mealType) {
        setModalMessage('請選擇餐點')
        setModalOpen(true)
        return false
    }

    return true
    }
    const submitGuestForm = async () => {
        if (submitLoading) return

        try {
            setSubmitLoading(true)

            const response = await fetch(
            import.meta.env.VITE_GOOGLE_SCRIPT_URL,
            {
                method: 'POST',
                body: JSON.stringify({
                name: guestName,
                relationship: guestType,
                attendance,
                adults: guestCount,
                childSeats: childSeatCount || 0,
                invitationType,
                address,
                contact,
                mealType,
                message,
                }),
            }
            )

            const result = await response.json()

            if (result.success) {
            setStep(4)
            scrollToHeight(400)
            } else {
            throw new Error('submit failed')
            }
        } catch (error) {
            setModalMessage('送出失敗，請稍後再試')
            setModalOpen(true)
        } finally {
            setSubmitLoading(false)
        }
        }
    const resetForm = () => {
    setGuestName('')
    setGuestType('')
    setAttendance('')
    setGuestCount('')
    setChildSeatCount('')
    setInvitationType('')
    setAddress('')
    setContact('')
    setMealType('葷食')
    setMessage('')
    setSearchName('')
    }
    const searchGuestStatus = async () => {
        if (!searchName.trim()) {
            setModalMessage('請先輸入查詢姓名')
            setModalOpen(true)
            return
        }

        try {
            setSearchLoading(true)

            const url = `${import.meta.env.VITE_GOOGLE_SCRIPT_URL}?name=${encodeURIComponent(searchName.trim())}`

            const response = await fetch(url)
            const result = await response.json()

            setSearchResult(result)
        } catch (error) {
            setModalMessage('查詢失敗，請稍後再試')
            setModalOpen(true)
        } finally {
            setSearchLoading(false)
        }
        }
  return (
    <div className="min-h-screen bg-[#F9F6F2] flex flex-col items-center justify-start pb-10 font-['Noto_Serif_TC']">
      <div className="w-full mb-6 relative z-[10]">
         <div className="relative  wedding-img-container">
            <img
            src={weddingImg}
            alt="婚紗照"
            className="h-full w-full max-w-[400px] object-cover object-[43%_35%] mx-auto"
            />
            <div className="absolute inset-x-0 -bottom-1 h-[30%] bg-gradient-to-t from-[#F6F1EC] via-[#F6F1EC]/50 to-transparent" />
            </div>
       </div>
       {step === 1 && (
          <div className='-mt-[45px] z-[20] w-[90%] max-w-[600px] mx-auto'>
            <div className="mb-2 font-['Noto_Serif_TC']">
                <div className="flex items-center justify-center my-2 w-full">
                    <div className="h-[1px] w-2/5 bg-[#D8BE8A] "></div>
                    <p className="text-[#D8BE8A] text-3xl mx-3 font-bold">♥</p>
                    <div className="h-[1px] w-2/5 bg-[#D8BE8A] "></div>
                </div>
                <div className="flex items-start justify-center my-2">
                    <div className="flex flex-col items-center justify-center">
                        <div className="text-3xl text-[#A63D52] tracking-widest mb-1 text-nowrap">晏綸</div>
                        <p className="text-[#D8BE8A] text-xl font-['MonteCarlo'] tracking-[0.2em] italic ">Allen</p>
                    </div>
                    <p className="text-[#D8BE8A] text-xl mx-3 mt-2 ">&</p>
                    <div className="flex flex-col items-center justify-center">
                        <div className="text-3xl text-[#A63D52] tracking-widest mb-1 text-nowrap">禹蓁</div>
                        <p className="text-[#D8BE8A] text-xl font-['MonteCarlo'] tracking-[0.2em] italic">Agnes</p>
                    </div>
                </div>
                <p className='text-center mt-5 italic text-[#97855a] tracking-[0.1em]'>一路上 感謝你們的陪伴 ~</p>
                <p className='text-center italic text-[#97855a] tracking-[0.1em]'>期待與你們共同慶祝這個特別的日子！</p>
                <p className='text-center italic text-[#97855a] tracking-[0.1em]'>誠摯邀請你們的到來</p>
                <div
                    className="
                        mt-6
                        rounded-[32px]
                        bg-[#FFFCF8]
                        backdrop-blur-md
                        border border-[#F0E6D8]
                        shadow-[0_12px_35px_rgba(73,59,62,0.08)]
                        overflow-hidden
                        md:flex 
                    "
                    >
                    {/* 日期 */}
                    <div className="px-7 py-7 text-center md:w-1/2">
                        <div className="flex justify-center mb-4">
                            <div className="w-12 h-12 rounded-full border border-[#EADFDA] bg-[#FFF8F1] flex items-center justify-center">
                                <svg
                                width="22"
                                height="22"
                                viewBox="0 0 24 24"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                                >
                                <path
                                    d="M8 2V5"
                                    stroke="#D8BE8A"
                                    strokeWidth="1.8"
                                    strokeLinecap="round"
                                />
                                <path
                                    d="M16 2V5"
                                    stroke="#D8BE8A"
                                    strokeWidth="1.8"
                                    strokeLinecap="round"
                                />
                                <rect
                                    x="3"
                                    y="5"
                                    width="18"
                                    height="16"
                                    rx="3"
                                    stroke="#D8BE8A"
                                    strokeWidth="1.8"
                                />
                                <path
                                    d="M3 9H21"
                                    stroke="#D8BE8A"
                                    strokeWidth="1.8"
                                />
                                <circle
                                    cx="12"
                                    cy="14"
                                    r="1.5"
                                    fill="#D8BE8A"
                                />
                                </svg>
                            </div>
                            </div>

                        <p
                        className="
                            text-[13px]
                            tracking-[0.18em]
                            text-[#A38C6D]
                            mb-3
                        "
                        >
                        婚宴日期
                        </p>

                        <p
                        className="
                            font-['Noto_Serif_TC']
                            text-[30px]
                            text-[#8F2F45]
                            font-semibold
                        "
                        >
                        2026.10.3
                        </p>

                        <p className="text-[#7A6A6E] mt-2">
                            星期六 ・ 12:00
                        </p>
                    </div>

                    {/* 分隔線 */}
                    <div className="md:hidden mx-8 h-px bg-[#EFE4D7]" />
                    <div className="hidden md:block my-8 w-px bg-[#EFE4D7]" />
                    {/* 地點 */}
                    <div className="px-7 py-7 text-center md:w-1/2">
                        <div className="flex justify-center mb-4">
                            <div className="w-12 h-12 rounded-full border border-[#EADFDA] bg-[#FFF8F1] flex items-center justify-center">
                                <svg
                                width="22"
                                height="22"
                                viewBox="0 0 24 24"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                                >
                                <path
                                    d="M12 21C12 21 18 15.5 18 10.5C18 7.18629 15.3137 4.5 12 4.5C8.68629 4.5 6 7.18629 6 10.5C6 15.5 12 21 12 21Z"
                                    stroke="#D8BE8A"
                                    strokeWidth="1.8"
                                />
                                <circle
                                    cx="12"
                                    cy="10.5"
                                    r="2"
                                    stroke="#D8BE8A"
                                    strokeWidth="1.8"
                                />
                                </svg>
                            </div>
                            </div>

                        <p
                        className="
                            text-[13px]
                            tracking-[0.18em]
                            text-[#A38C6D]
                            mb-3
                        "
                        >
                        婚宴地點
                        </p>

                        <p
                        className="
                            font-['Noto_Serif_TC']
                            text-[26px]
                            text-[#8F2F45]
                            font-semibold
                            leading-relaxed
                        "
                        >
                        高雄翰品酒店
                        </p>

                        <p className="text-[#7A6A6E] mt-2">
                        高雄市鹽埕區光明里大仁路43號
                        </p>
                    </div>
                    </div>
                
            </div>
            
            <div className="flex items-center justify-center flex-col my-10">
              <button className="cursor-pointer bg-[#8F2F45] text-white
                    font-medium
                    tracking-wide
                    shadow-[0_8px_20px_rgba(143,47,69,0.25)]
                    transition-all duration-200
                    active:scale-[0.98]
                    hover:bg-[#7A2438] px-4 py-2 rounded-full w-2/3 mb-3" onClick={() => {setStep(2); scrollToHeight(400);}}>前往填寫</button>
              <button className="cursor-pointer border border-[#D8BE8A]
                bg-white
                text-[#7A2438]
                font-medium
                transition-all duration-200
                active:scale-[0.98]
                hover:bg-[#FBF7F0] px-4 py-2 rounded-full w-2/3" onClick={() => setStep(0)}>查詢回覆狀態</button>
            </div>
          </div>
        )}
        <div className="w-full relative z-[20] font-['Noto_Serif_TC']">
            {(step !== 1 && step !== 0) && (
                <div className="-mt-[40px] mb-5 max-w-[400px] w-[80%]  mx-auto relative">
                <div className="flex absolute w-full top-4 items-center justify-center z-[89]">
                    <div className={`h-[2px] w-[calc((100%-96px)/2)] ${(step === 3 || step === 4) ? 'bg-[#A63D52]' : 'bg-[#D8BE8A]'} mr-6`}></div>
                    <div className={`h-[2px] w-[calc((100%-96px)/2)] ${(step === 4) ? 'bg-[#A63D52]' : 'bg-[#D8BE8A]'}`}></div>
                </div>
                <div className="flex items-center justify-between w-full relative z-[99]">
                    <div className="flex flex-col items-center justify-center">
                    <div className={`w-[32px] h-[32px] ${(step === 2 || step === 3 || step === 4) ? 'bg-[#A63D52] text-white shadow-md' : 'bg-[#D8BE8A] text-[#ffffff]'} rounded-full flex items-center justify-center`}>1</div>
                    <div className={`text-sm font-medium mt-1 text-nowrap ${(step === 2 || step === 3 || step === 4) ? 'text-[#A63D52] ' : 'text-[#D8BE8A]'}`}>資料填寫</div>
                    </div>
                    <div className="flex flex-col items-center justify-center">
                    <div className={`w-[32px] h-[32px] ${(step === 3 || step === 4) ? 'bg-[#A63D52] text-white shadow-md' : 'bg-[#D8BE8A] text-[#ffffff]'} rounded-full flex items-center justify-center`}>2</div>
                    <div className={`text-sm font-medium mt-1 text-nowrap ${(step === 3 || step === 4) ? 'text-[#A63D52] ' : 'text-[#D8BE8A]'}`}>確認內容</div>
                    </div>
                    <div className="flex flex-col items-center justify-center">
                    <div className={`w-[32px] h-[32px] ${step === 4 ? 'bg-[#A63D52] text-white shadow-md' : 'bg-[#D8BE8A] text-[#ffffff]'} rounded-full flex items-center justify-center`}>3</div>
                    <div className={`text-sm font-medium mt-1 text-nowrap ${(step === 4) ? 'text-[#A63D52] ' : 'text-[#D8BE8A]'}`}>完成送出</div>
                    </div>
                </div>
                </div>
            )}

            {(step === 2 || step === 3) && (
            <div className={`mx-auto bg-[#FFFDFC] rounded-[32px] border border-[#EADFDA] shadow-[0_12px_40px_rgba(73,59,62,0.08)] p-8 w-[90%] max-w-[600px]`}>
                {step === 2 && (
                <div>
                    <div className="mb-4">
                    <p className="mb-2 font-bold">*賓客姓名</p>
                    <input
                        type="text"
                        placeholder="請輸入姓名"
                        value={guestName}
                        onChange={(e) => setGuestName(e.target.value)}
                        className=" text-[#616161] border border-gray-300 p-2 rounded-md w-full mb-4"
                    />
                    </div>

                    <div className="mb-4">
                    <p className="mb-2 font-bold">*請問您是新郎還是新娘的親友呢~</p>
                    <div className="cursor-pointer grid w-full gap-4">
                        {['新郎親友', '新娘親友', '新娘長輩的親友', '新郎長輩的親友'].map((item) => {
                        const selected = isSelected(item, guestType)
                        return (
                            <div key={item} className={optionClass(selected)} onClick={() => setGuestType(item)}>
                            <div className={radioOuterClass(selected)}>
                                <div className={radioInnerClass(selected)}></div>
                            </div>
                            <span className={optionTextClass(selected)}>{item}</span>
                            </div>
                        )
                        })}
                    </div>
                    </div>

                    <div className="mb-4">
                    <p className="mb-2 font-bold">*是否願意和我們共進午宴？</p>
                    <div className="flex flex-col items-center justify-around">
                        {['我一定到場見證幸福！', '好可惜...無法出席'].map((item) => {
                        const selected = isSelected(item, attendance)
                        return (
                            <div key={item} className={`cursor-pointer mb-2 ${optionClass(selected)}`} onClick={() => setAttendance(item)}>
                            <div className={radioOuterClass(selected)}>
                                <div className={radioInnerClass(selected)}></div>
                            </div>
                            <span className={optionTextClass(selected)}>{item}</span>
                            </div>
                        )
                        })}
                    </div>
                    </div>

                    <div className="mb-4">
                    <p className="mb-2 font-bold">*請問出席人數（包含小孩）</p>
                    <input
                        type="number"
                        min="0"
                        value={guestCount}
                        onChange={(e) => setGuestCount(e.target.value)}
                        className="text-[#616161] border border-gray-300 p-2 rounded-md w-full mb-4"
                    />
                    </div>

                    <div className="mb-4">
                    <p className="mb-2 font-bold">承上題，請問兒童椅需要幾張呢？</p>
                    <input
                        type="number"
                        min="0"
                        value={childSeatCount}
                        onChange={(e) => setChildSeatCount(e.target.value)}
                        className="text-[#616161] border border-gray-300 p-2 rounded-md w-full mb-4"
                    />
                    </div>
                    <div className="mb-4">
                        <p className="mb-2 font-bold">*想要吃什麼</p>
                        <select
                            value={mealType}
                            onChange={(e) => setMealType(e.target.value)}
                            className="cursor-pointer border border-gray-300 p-2 rounded-md w-full mb-4"
                        >
                            <option value="葷食">葷食</option>
                            <option value="素食">素食</option>
                        </select>
                    </div>
                    <div className="mb-4">
                    <p className="mb-2 font-bold">*想要的喜帖方式</p>
                    <select
                        value={invitationType}
                        onChange={(e) => setInvitationType(e.target.value)}
                        className="cursor-pointer border border-gray-300 p-2 rounded-md w-full mb-4"
                    >
                        <option value="" disabled>請選擇</option>
                        <option value="mail">想要電子</option>
                        <option value="card">想要紙本</option>
                        <option value="both">紙本跟電子都想要</option>
                    </select>
                    </div>

                    <div className="mb-4">
                    <p className="mb-2 font-bold">承上題，如有需寄送喜帖，請留下寄送地址</p>
                    <input
                        type="text"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        className="text-[#616161] border border-gray-300 p-2 rounded-md w-full mb-4"
                    />
                    </div>

                    <div className="mb-4">
                    <p className="mb-2 font-bold">*留下信箱或LINE ID，把電子喜帖傳給你</p>
                    <input
                        type="text"
                        value={contact}
                        onChange={(e) => setContact(e.target.value)}
                        className="text-[#616161] border border-gray-300 p-2 rounded-md w-full mb-4"
                    />
                    </div>

                    

                    <div className="mb-4">
                    <p className="mb-2 font-bold">想與新人們說的話</p>
                    <input
                        type="text"
                        placeholder="請輸入留言"
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        className="text-[#616161] border border-gray-300 p-2 rounded-md w-full mb-4"
                    />
                    </div>

                    <div className="flex items-center justify-center flex-col my-4">
                    <button className="cursor-pointer bg-[#8F2F45] text-white
                            font-medium
                            tracking-wide
                            shadow-[0_8px_20px_rgba(143,47,69,0.25)]
                            transition-all duration-200
                            active:scale-[0.98]
                            hover:bg-[#7A2438] px-4 py-2 rounded-full w-2/3 mb-3" onClick={() => {if (!validateStep2()) return; setStep(3); scrollToHeight(400);}}>下一步</button>
                            <button className="cursor-pointer border border-[#D8BE8A]
                        bg-white
                        text-[#7A2438]
                        font-medium
                        transition-all duration-200
                        active:scale-[0.98]
                        hover:bg-[#FBF7F0] px-4 py-2 rounded-full w-2/3" onClick={() => {resetForm();setStep(1)}}>返回主頁</button>
                    </div>
                </div>
                )}

                {step === 3 && (
                <div>
                    <div className="text-center mb-6">
                    <p className="text-[#A63D52] text-xl font-bold mb-2">請確認以下內容</p>
                    <p className="text-sm text-[#8B7A7E]">送出前請再次確認資料是否正確</p>
                    </div>

                    <div className="bg-[#FBF5F2] border border-[#E8D8D2] rounded-2xl p-4 mb-5">
                    {confirmRows.map((row) => (
                        <div key={row.label} className="py-3 border-b border-[#E8D8D2] last:border-b-0">
                        <p className="text-sm text-[#9D8B8F] mb-1">{row.label}</p>
                        <p className="font-bold text-[#4F3E42] break-words">{row.value}</p>
                        </div>
                    ))}
                    </div>

                    <div className="bg-[#FFF8F5] border border-[#F0DDD6] rounded-xl p-4 mb-5">
                    <p className="text-sm text-[#A63D52] font-bold mb-1">溫馨提醒</p>
                    <p className="text-sm text-[#7A6A6E] leading-relaxed">
                        若資料有誤，請點選「回上一步」修改；確認無誤後再送出回覆。
                    </p>
                    </div>

                    <div className="flex items-center justify-center flex-col my-4">
                    
                    <button
                        className="
                            cursor-pointer bg-[#8F2F45] text-white font-medium tracking-wide shadow-[0_8px_20px_rgba(143,47,69,0.25)]
                            transition-all duration-200 hover:bg-[#7A2438] px-4 py-2 rounded-full w-2/3
                            disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2  mb-3"
                        disabled={submitLoading}
                        onClick={submitGuestForm}
                        >
                        {submitLoading && (
                            <div
                            className="
                                w-4
                                h-4
                                rounded-full
                                border-2
                                border-white/40
                                border-t-white
                                animate-spin
                            "
                            />
                        )}

                        {submitLoading ? '送出中...' : '確認送出'}
                        </button>
                        <button className="cursor-pointer border border-[#D8BE8A]
                        bg-white
                        text-[#7A2438]
                        font-medium
                        transition-all duration-200
                        active:scale-[0.98]
                        hover:bg-[#FBF7F0] px-4 py-2 rounded-full w-2/3" onClick={() => setStep(2)}>回上一步</button>
                    </div>
                </div>
                )}
            </div>
            )}
            {step === 0 && (
                <div className="mx-auto -mt-[46px] w-[75%] max-w-[430px]">
                    <div className="flex items-center justify-center my-2 w-full">
                        <div className="h-[1px] w-2/5 bg-[#D8BE8A] "></div>
                        <p className="text-[#D8BE8A] text-3xl mx-3 font-bold">♦</p>
                        <div className="h-[1px] w-2/5 bg-[#D8BE8A] "></div>
                    </div>
                    <p className="text-[#D8BE8A] text-xl font-bold text-center mb-2">
                        查詢填寫狀態
                    </p>
                    <p className="text-[#8B7A7E] text-sm text-center mb-5">
                    請輸入填寫時的姓名
                    </p>

                    <input
                    type="text"
                    value={searchName}
                    onChange={(e) => {
                        setSearchName(e.target.value)
                    }}
                    placeholder="請輸入姓名"
                    className="
                        text-[#616161]
                        border border-gray-300
                        p-3
                        rounded-2xl
                        w-full
                        mb-4
                    "
                    />

                    {/* 查詢按鈕 */}
                    <button
                    className="
                        cursor-pointer bg-[#8F2F45]
                        text-white
                        font-medium
                        tracking-wide
                        shadow-[0_8px_20px_rgba(143,47,69,0.25)]
                        transition-all duration-200
                        active:scale-[0.98]
                        hover:bg-[#7A2438]
                        px-4 py-3 rounded-full
                        w-full mb-5
                    "
                    onClick={searchGuestStatus}
                    disabled={searchLoading}
                    >
                    {searchLoading ? '查詢中...' : '查詢填寫狀態'}
                    </button>

                    {/* 查詢成功 */}
                    {searchResult?.found === true && (
                    <div className="rounded-2xl bg-[#f9f9f9] border border-[#E8D8D2] p-5 my-5">
                        <p className="text-[#A63D52] font-bold text-lg mb-3">
                        已查詢到填寫紀錄
                        </p>

                        <div className="space-y-3 text-[#4F3E42]">
                        <div>
                            <p className="text-sm text-[#9D8B8F]">
                            賓客姓名
                            </p>
                            <p className="font-bold">
                            {searchResult.data['賓客姓名']}
                            </p>
                        </div>

                        <div>
                            <p className="text-sm text-[#9D8B8F]">
                            是否出席
                            </p>
                            <p className="font-bold">
                            {searchResult.data['是否出席']}
                            </p>
                        </div>

                        {searchResult.data['是否出席'] === '我一定到場見證幸福！' && (<div>
                            <p className="text-sm text-[#9D8B8F]">
                            出席成人
                            </p>
                            <p className="font-bold">
                            {searchResult.data['出席成人']}
                            </p>
                        </div>)}

                        {searchResult.data['是否出席'] === '我一定到場見證幸福！' && (<div>
                            <p className="text-sm text-[#9D8B8F]">
                            飲食需求
                            </p>
                            <p className="font-bold">
                            {
                                searchResult.data[
                                '飲食需求（一般／素食／其他）'
                                ]
                            }
                            </p>
                        </div>)}
                        </div>

                        <p className="text-sm text-[#7A6A6E] mt-4 leading-relaxed">
                        如查詢結果有誤或需修改資料，請聯繫新郎或新娘本人唷！
                        </p>
                    </div>
                    )}

                    {/* 查無資料 */}
                    {searchResult?.found === false && (
                    <div className="mt-5 rounded-2xl bg-[#f9f9f9] border border-[#EADFDA] p-5 text-center my-5">
                        <p className="text-[#8F2F45] font-bold mb-2">
                        尚未查到填寫紀錄
                        </p>
                        <p className="text-sm text-[#7A6A6E] leading-6">
                        請確認姓名是否輸入正確，或直接前往填寫表單。
                        </p>

                        <button
                        className="
                            cursor-pointer mt-5
                            h-[46px]
                            w-full
                            rounded-full
                            border border-[#D8BE8A]
                            bg-[#FFFDFC]
                            text-[#8F2F45]
                            font-medium
                            transition-all
                            active:scale-[0.98]
                            cursor-pointer
                        "
                        onClick={() => setStep(2)}
                        >
                        前往填寫表單
                        </button>
                    </div>
                    )}
                    <div className='text-center'>
                    </div>
                    <button className="cursor-pointer border border-[#D8BE8A]
                bg-white
                text-[#D8BE8A]
                font-medium
                transition-all duration-200
                active:scale-[0.98]
                hover:bg-[#FBF7F0] px-4 py-2 rounded-full w-full" onClick={() => {setStep(1); setSearchResult(null); setSearchName('')}}>回到主頁</button>
                </div>
            )}
            {step === 4 && (
                <div className="w-[85%] mx-auto max-w-[500px]">
                    <div className="relative overflow-hidden rounded-2xl bg-[#FBF5F2] border border-[#E8D8D2] p-6 text-center w-full mb-5">
                    <div className="absolute -top-6 -left-6 w-20 h-20 rounded-full bg-[#F1D8D2] opacity-60"></div>
                    <div className="absolute -bottom-8 -right-8 w-28 h-28 rounded-full bg-[#E8C4BE] opacity-40"></div>

                    <div className="relative z-10">
                        <div className="mx-auto mb-4 w-16 h-16 rounded-full bg-[#A63D52] text-white flex items-center justify-center text-3xl shadow-md">
                        ♥
                        </div>

                        <p className="text-2xl font-bold text-[#A63D52] mb-3">謝謝您的填寫</p>
                        <p className="text-[#4F3E42] leading-relaxed mb-2">
                        我們已收到您的回覆
                        </p>
                        <p className="text-[#7A6A6E] leading-relaxed">
                        謝謝你願意參與我們人生中重要的一天，
                        期待在婚禮當天與你相見。
                        </p>

                        <div className="my-6 border-t border-[#E8D8D2]"></div>

                        <div className="text-left bg-white/70 rounded-xl p-4">
                        <p className="text-sm text-[#9D8B8F] mb-1">回覆姓名</p>
                        <p className="font-bold text-[#4F3E42] mb-3">{guestName || '未填寫'}</p>

                        <p className="text-sm text-[#9D8B8F] mb-1">出席狀態</p>
                        <p className="font-bold text-[#4F3E42]">{attendance}</p>
                        </div>
                    </div>
                    </div>

                    <div className="flex items-center justify-center flex-col my-4">
                    <button className="cursor-pointer border border-[#D8BE8A]
                        bg-white
                        text-[#7A2438]
                        font-medium
                        transition-all duration-200
                        active:scale-[0.98]
                        hover:bg-[#FBF7F0] px-4 py-2 rounded-full w-2/3" onClick={() => {resetForm();setStep(1)}}>回到主頁</button>
                    </div>
                </div>
                )}
        </div>
        {modalOpen && (
        <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/35 px-5">
            <div
            className="
                w-full
                max-w-[340px]
                rounded-[32px]
                bg-[#FFFDFC]
                p-6
                shadow-[0_18px_45px_rgba(73,59,62,0.18)]
                border border-[#EFE4D7]
            "
            >
            <div className="flex justify-center mb-4">
                <div
                className="
                    w-14 h-14
                    rounded-full
                    bg-[#f9e6ea]
                    flex items-center justify-center
                    text-[#A63D52]
                    text-2xl
                "
                >
                !
                </div>
            </div>

            <p className="text-center text-[#493B3E] text-lg font-semibold mb-2">
                小提醒
            </p>

            <p className="text-center text-[#7A6A6E] leading-7 mb-6">
                {modalMessage}
            </p>

            <button
                className="
                cursor-pointer w-full
                h-[52px]
                rounded-full
                bg-[#8F2F45]
                text-white
                font-medium
                shadow-[0_8px_20px_rgba(143,47,69,0.25)]
                active:scale-[0.98]
                transition
                "
                onClick={() => setModalOpen(false)}
            >
                我知道了
            </button>
            </div>
        </div>
        )}
    </div>
  )
}