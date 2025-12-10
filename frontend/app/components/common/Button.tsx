

function Button({ children, onClick, type = 'primary' }: { children: React.ReactNode, onClick: () => void, type?: 'primary' | 'secondary' }) {

    const primaryClasses = 'block text-white p-2 rounded-md self-end'
    const secondaryClasses = 'block text-accent p-2 rounded-3xl self-end border border-accent'
  return (
    <button className={type === 'primary' ? primaryClasses : secondaryClasses} onClick={onClick}>
      {children}
    </button>
  )
}

export default Button