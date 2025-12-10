

function Button({ children, onClick, type = 'primary' }: { children: React.ReactNode, onClick: () => void, type?: 'primary' | 'secondary' }) {

    const primaryClasses = 'block text-white rounded-md self-end'
    const secondaryClasses = 'block text-accent rounded-4xl self-end border border-accent'
  return (
    <button className={`hover:bg-accent/20 py-[10px]  px-[18px] font-semibold ${type === 'primary' ? primaryClasses : secondaryClasses}`} onClick={onClick}>
      {children}
    </button>
  )
}

export default Button