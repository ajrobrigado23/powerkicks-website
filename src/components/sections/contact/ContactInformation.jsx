export default function ContactInformation() {
    return (
        <address className="grid gap-1 not-italic">
            <p><span className="font-semibold" aria-hidden="true">A</span>:
                <span className="sr-only"> Address: </span>
                {" "}NIA Road, 210 Bucandala III, Imus, Cavite (near Imus National High School)
            </p>
            <p><span className="font-semibold" aria-hidden="true">E</span>:
                <a className="break-words hover:underline" href="mailto:powerkickstkd2018@gmail.com">
                    {" "}powerkickstkd2018@gmail.com
                </a>
            </p>
            <p><span className="font-semibold" aria-hidden="true">H</span>:
                {" "}Monday to Friday, 8:30am - 5:00pm
            </p>
        </address>
    );
}
