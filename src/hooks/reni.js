import { useSendEmail } from 'reni-sdk-react';


function EmailForm(name, subject, body, editor_type="html", sender_name="FIRESWITCH Website") {
// function EmailForm() {
  const { loading, error, data, execute } = useSendEmail();

  const handleSubmit = async () => {
    try {
      await execute({
        name: name,
        to: "hello@fireswitch.tech",
        subject: subject,
        body: body,
        editor_type: editor_type,
        sender_name: sender_name,
      });
      alert('Email sent!');
      
      if (data.status === 'success') {
        console.log('Email sent successfully:', data);
      }else {
        console.error('Email sending failed:', data);
      }
    } catch (err) {
      alert('Failed: ' + err.message);
    }
  };

  return (
    <div>
      <button onClick={handleSubmit} disabled={loading}>
        {loading ? 'Sending...' : 'Send Welcome Email'}
      </button>
      {error && <p style={{ color: 'red' }}>{error.message}</p>}
    </div>
  );
}

export default EmailForm