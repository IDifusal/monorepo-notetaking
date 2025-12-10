function dateToFriendlyFormat(date) {
    const dateString = typeof date === 'string' ? date : date.toISOString().split('T')[0];
    const [year, month, day] = dateString.split('-').map(Number);
    
    const inputDate = new Date(year, month - 1, day);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    const inputDateOnly = new Date(inputDate.getFullYear(), inputDate.getMonth(), inputDate.getDate());
    const todayOnly = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    const yesterdayOnly = new Date(yesterday.getFullYear(), yesterday.getMonth(), yesterday.getDate());

    if (inputDateOnly.getTime() === todayOnly.getTime()) {
        return 'today';
    }
    
    if (inputDateOnly.getTime() === yesterdayOnly.getTime()) {
        return 'yesterday';
    }

    return inputDate.toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric'
    });
}

export default dateToFriendlyFormat