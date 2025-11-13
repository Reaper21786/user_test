import { Event } from '../../types/event';

interface EventIndicatorProps {
    events: Event[];
}

export const EventIndicator = ({ events }: EventIndicatorProps) => {
    if (!events.length) return null;

    return (
        <div className="flex flex-col gap-1 mt-1">
            {events.slice(0, 2).map((event) => (
                <div
                    key={event.id}
                    className={`text-xs px-1 py-0.5 rounded truncate ${event.type === 'class' ? 'bg-indigo-100 text-indigo-700' :
                            event.type === 'test' ? 'bg-red-100 text-red-700' :
                                event.type === 'seminar' ? 'bg-green-100 text-green-700' :
                                    event.type === 'workshop' ? 'bg-purple-100 text-purple-700' :
                                        'bg-blue-100 text-blue-700'
                        }`}
                >
                    {event.time} {event.title}
                </div>
            ))}
            {events.length > 2 && (
                <div className="text-xs text-gray-500 px-1">
                    +{events.length - 2} more
                </div>
            )}
        </div>
    );
}; 