const colors = ['bg-sun', 'bg-mint', 'bg-blush', 'bg-haze']

export const colorAt = (index) => colors[index % colors.length]
