type EventType<T> = new (...args: any[]) => T
type EventCallBack<T> = ((event: T) => void)

export class EventBus{
    private listeners = new Map<EventType<any>, EventCallBack<any>[]>()
    private events: {eventInstance: any, priority: number}[] = []
    enableEventPriority: boolean = false

    on<T>(eventClass: EventType<T>, callBack: EventCallBack<T>){
        if(!this.listeners.has(eventClass)){
            this.listeners.set(eventClass, [])
        }
        this.listeners.get(eventClass)?.push(callBack)
    }

    emit<T extends object>(eventInstance: T){
        const eventClass = eventInstance.constructor as EventType<T>
        const callbacks = this.listeners.get(eventClass) as EventCallBack<T>[] | undefined

        if (!callbacks) return
        for (const callback of callbacks) {
            callback(eventInstance)
        }
    }

    clear(){
        this.listeners.clear()
        this.events.length = 0
    }

    printDebug(){
        console.groupCollapsed("Events")
        for(const [key, value] of this.listeners.entries()){
            console.log("Event: [" + key.name + "] Listeners [" + value?.length + "]")
        }
        console.groupEnd()
    }
}