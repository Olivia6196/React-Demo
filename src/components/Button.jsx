export default function Button(props) {
    if (props.isLink) {
        return <a href={props.href}>{props.text}</a>
    }
    return <button>{props.text}</button>
}