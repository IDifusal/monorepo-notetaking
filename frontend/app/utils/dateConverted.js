function dateToFriendlyFormat(date) {
    let dateObj;
    
    if (typeof date === 'string') {
        dateObj = new Date(date);
        if (isNaN(dateObj.getTime())) {
            return 'Invalid Date';
        }
    } else if (date instanceof Date) {
        dateObj = date;
    } else {
        return 'Invalid Date';
    }
    
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    const inputDateOnly = new Date(dateObj.getFullYear(), dateObj.getMonth(), dateObj.getDate());
    const todayOnly = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    const yesterdayOnly = new Date(yesterday.getFullYear(), yesterday.getMonth(), yesterday.getDate());

    if (inputDateOnly.getTime() === todayOnly.getTime()) {
        return 'today';
    }
    
    if (inputDateOnly.getTime() === yesterdayOnly.getTime()) {
        return 'yesterday';
    }

    return dateObj.toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric'
    });
}

export default dateToFriendlyFormat