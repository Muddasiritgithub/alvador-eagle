<?php

// Vercel entry point: every request is routed here (see vercel.json) and
// handed to Laravel's normal front controller.
//
// This file lives in /api, so without the lines below Laravel would think the
// app is installed under "/api" and strip it from every URL ("/api/projects"
// would become "/projects"). Pretend the script sits at the site root instead.
$_SERVER['SCRIPT_NAME'] = '/index.php';
$_SERVER['PHP_SELF'] = '/index.php';
$_SERVER['SCRIPT_FILENAME'] = __DIR__.'/../public/index.php';

require __DIR__.'/../public/index.php';
