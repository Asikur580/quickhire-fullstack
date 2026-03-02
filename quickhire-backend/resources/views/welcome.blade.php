<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">

<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Laravel</title>
    <style>
        body {
            font-family: 'figtree', sans-serif;
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
            margin: 0;
            background-color: #f3f4f6;
        }

        .content {
            text-align: center;
        }

        h1 {
            color: #1f2937;
        }
    </style>
</head>

<body>
    <div class="content">
        <h1>Welcome to QuickHire Backend</h1>
        <p>The REST API is up and running.</p>
    </div>
</body>

</html>