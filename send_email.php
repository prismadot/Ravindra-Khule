<?php
header('Content-Type: application/json');
$response = [
    'success' => false,
    'message' => ''
];
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $name = htmlspecialchars(trim($_POST["name"] ?? ''));
    $email = htmlspecialchars(trim($_POST["email"] ?? ''));
    $phone = htmlspecialchars(trim($_POST["phone"] ?? ''));
    $message = htmlspecialchars(trim($_POST["message"] ?? ''));

    if (empty($name) || empty($email) || empty($phone) || empty($message)) {
        $response['message'] = "All fields are required. Please fill out the form completely.";
        echo json_encode($response);
        exit;
    }

    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $response['message'] = "Please enter a valid email address.";
        echo json_encode($response);
        exit;
    }

    $to = "contact@ravindrakhule.com, avinashpatale1008@gmail.com";
    $subject = "New Contact Form Submission from $name";
    $body = "You have received a new message from $name.\n\n".
            "Email: $email\n".
            "Phone: $phone\n\n".
            "Message:\n$message";
    $headers = "From: $email";

    if (mail($to, $subject, $body, $headers)) {
        $response['success'] = true;
        $response['message'] = "Thank you! Your message has been sent successfully.";
    } else {
        $response['message'] = "Sorry, there was a problem sending your message. Please try again later.";
    }
} else {
    $response['message'] = "Invalid request method.";
}

echo json_encode($response);
?>
