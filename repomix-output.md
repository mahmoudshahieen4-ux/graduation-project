This file is a merged representation of the entire codebase, combined into a single document by Repomix.

# File Summary

## Purpose
This file contains a packed representation of the entire repository's contents.
It is designed to be easily consumable by AI systems for analysis, code review,
or other automated processes.

## File Format
The content is organized as follows:
1. This summary section
2. Repository information
3. Directory structure
4. Repository files (if enabled)
5. Multiple file entries, each consisting of:
  a. A header with the file path (## File: path/to/file)
  b. The full contents of the file in a code block

## Usage Guidelines
- This file should be treated as read-only. Any changes should be made to the
  original repository files, not this packed version.
- When processing this file, use the file path to distinguish
  between different files in the repository.
- Be aware that this file may contain sensitive information. Handle it with
  the same level of security as you would the original repository.

## Notes
- Some files may have been excluded based on .gitignore rules and Repomix's configuration
- Binary files are not included in this packed representation. Please refer to the Repository Structure section for a complete list of file paths, including binary files
- Files matching patterns in .gitignore are excluded
- Files matching default ignore patterns are excluded
- Files are sorted by Git change count (files with more changes are at the bottom)

# Directory Structure
````
graduation-project-main/
  .git/
    hooks/
      applypatch-msg.sample
      commit-msg.sample
      fsmonitor-watchman.sample
      post-update.sample
      pre-applypatch.sample
      pre-commit.sample
      pre-merge-commit.sample
      pre-push.sample
      pre-rebase.sample
      pre-receive.sample
      prepare-commit-msg.sample
      push-to-checkout.sample
      sendemail-validate.sample
      update.sample
    info/
      exclude
    logs/
      refs/
        heads/
          master
      HEAD
    objects/
      00/
        03946343184e3ac1886f19a536ac1671130385
        0e617d923a6f8a545ca878667c442752dc8126
      02/
        6d018c68313ed95e7cc32a7bc733099b401006
      04/
        89946bbcb2a6776209ac3178a11d9e73f32886
      05/
        918aab3412a2ab508e58ea744dd2632614c77e
      06/
        44373c2fcf9630cabd958a395fdc6328178c05
      07/
        03d95f175eca90d5b7eedf7f411aad5ccbf565
        7d6561efc6c0ee9d64ab4e1460710907c13745
      08/
        c570c5fa1b85a4deb6326f2d8af0fd586463de
        e4d9d3aba8325c933864df558b190745d7c2c0
      0a/
        b5490e0c002bed733613df247d8f72eecc7198
      0b/
        c0d696ccc0794844803578881664ec797e2d02
      0d/
        eca5d12e692172338c24c065dbb0c4c3ed0453
      0e/
        d0991a722084051a9a168b5b2a36f89e4619ac
      0f/
        30e655d705aab4bc7ed17b470314ccca74ff0d
        a141c423a94fa780a902f437e84be84cbcda16
      11/
        f02fe2a0061d6e6e1f271b21da95423b448b32
      13/
        00dc99c9492dadd81d147e7870d155aad6e612
        309436ea93142bae98f41d3303487653f43951
      17/
        a2e165a136eb7e046ec1e10e7e9b1a40823376
      18/
        6ab4f5c6c4b25530031ad7083e3ed0c7cc7de3
      1a/
        516aabc9c000f1aefc75564f2f989e2ac73203
      1e/
        919eb0a0e3d7b1e485f47a62c357968e6ea865
        f620f9cbce7cecf7c569c797b73fe4a23298b5
      1f/
        594835c43856d784fdff5c26966bde53d1fcd6
      22/
        567aabee14f9c9ef0c4fe581364d26d2e2d198
        592ecad76ac02669d44f13660dc771e1aa6f97
      23/
        b7379eecd637a07d37409d4f68d26ec2cb0306
        cceb08f286467d1bbb823b04509c1f6f2ba68c
      25/
        578ae0ec1e9b1f6e8faee4fc60e6b710303c9a
      26/
        acb6a5899a614569121aa242a00ff142436d74
      2b/
        5de83db225a18ffb4c5c2b2887591545c7ae83
      2e/
        3211e7df28702bbcff8b51a4b17f53b55f1442
        c242c9a663ba12b6b36d4d9367fa9ce9ae7217
      2f/
        21b3f1ac85755b434ce6a124ef398701fc3088
      30/
        1f30ca62df8866af8ae9795af855b4cfcf00f0
        550f8a1746c90845f68e398f53bb95b284c661
      31/
        036c12a2805840573fb49cc4d92d1ac5aa54a3
      34/
        46af0e7296e1d09a83cc0cc2b4cc3515ddb239
        c55d4e4f30d62ed0a87d75c849da04f833dc94
      35/
        ec3b9d7586b46c0fd3450ba21e30ef666cfcd6
        fb84aefb0bce62acd4dd49ef78b34bacace149
      36/
        bd94e91d7495de85d1f3f18c6f977fc363bab5
      37/
        bf633913b1e2d59c2aac58a3f7ece70ac93a66
      39/
        c19b2bfdda9c29d36090d79fbfbd25519dcf39
      3e/
        5d1d9d830bd2be71349af38b8aed863c3cc360
      3f/
        3f90588f62c1854be60f6e1fc9b1ddbc60bfe7
        791e28847435df282702cb0b20fa39f38dd3d4
        95d953b6989e385378611e7c4e69e5405c78c1
      46/
        14da2b34e7d8de8088addf7f8b4421df752367
      48/
        164c6853254a453d371caed133dc0e9c8851d6
        3be4fea033f0be15e3faa4df22ad321873daa8
        8b102dc42eedeeef9323db026b48206ec7c942
      4a/
        b740543dc5b6f4960f07e3da6157f0fecff7c9
      4b/
        17338ae9d4c7a7fb609b872fb18e2fcbcb871b
      4e/
        e1f7a8da8fd856a762de926216f3f381a5235b
      4f/
        5e8db74b11524131a9f915a7841655760e2901
      50/
        6dd2eef1bd91bc7cceaca35458a3135b522596
      57/
        1478d75182acfaaf3193af17b68dbde579a2ec
      58/
        07a5d8d8fd6b70828ab766adccd7569f1d2c38
      5a/
        86d2a8aeff6b6a27008e3e5f15000b27897f78
      5d/
        344e6b6cb88361596c95deeaf8c33a37f7ba36
      60/
        d79bcb8b123208b859a4e2ee694f7d80eda6e9
      63/
        d18d93ea3cac15ff07b302c519cf73bcb2e134
        d217a5992c9838aa7099edb092f0cc199080be
      6f/
        79d8776d1973f753357ff119e032f7bfd290d3
        b5513f2ebd8971fd8e4216425a601f9930b0cf
      74/
        1ed09b8116eccb35557f5e506ed4e560c59594
        4bb5c81f37a26301d3a6f1a643386ec5e69e35
      75/
        061b27ff38a8507bc865d47edc3c617e7f90d1
      76/
        ed7c6f17001211ae07da66826bc2ab6bd39589
      7a/
        67fc548e4cb90b7409ce9269ca92c874881b1d
      7b/
        0b41cdbb5f2df03a9874af7f40b39077b88ce4
      7c/
        0be747a2d8e0b3eba5fe856af46373c5129754
        2f1c47fdbdc560a2c56124fc9651fc274f28a1
        a37f3f270a12164afb3e9353fa456c2a709c6f
      7d/
        49a61ba2723af17a1da7dfc86e59194d00ee27
      7e/
        9bcc0d47211323d582975f5e4ae566ad37aa8f
      80/
        e07b4b01d468e8528405f42a8f006a0ab68d0a
      81/
        d8f35c42c7d73a3a3e06131319e689ee942775
      82/
        7c78d6d946621c00b85ee64c1024bf09e4dc91
        df2bb4336bf40cc79f3af72eb37a56172ea696
      83/
        fbb066544bf9312399b2930173c0f7f15e704e
      84/
        9ba44f35b234a9f069790df3507611c70b58cc
        a1205aa865fad458b7275919a2519db33acd92
      85/
        f6f8f1b08cb3b7ea57849fe98b2bfbfce65dfa
      87/
        e8a658a6ef77dd3fbd4db08abf70015b12eb8a
      8a/
        95869f9474107cf3da5cc57bb0556f7878544a
      8b/
        05b48dbfd9264301e3891ed0d026446a798e24
        4f69b86a4598e8ce808d6cefca40deaf9816d3
      8d/
        3a4d4b48c0713187929fe2a85a837a43838bf3
      8f/
        8487b78f29b1893f82ba17ea91997d429d56ba
      90/
        2b4ebf56efefeb71fad3b991dc6502a6340d6a
      94/
        6d5236cd2cb73c4fb5888104cf7eaf367accda
      95/
        0b5070c12c1cd4899afc4e86829ae64208f99d
      96/
        f15bada35d6415a7c885611ba0f54aa58bdab7
      9b/
        a9be5e0c0db97ef4d037fcdace93f7d8919c34
      9c/
        4e9684ad64439927b89b74738051095f5ff595
      9e/
        8475fcce3cde7b6c93a2fd4aff0f8e5672f664
      a0/
        892d755f1c49774d1e6a05f509c6b5d5e72110
      a2/
        f5517d4739db57d1952df357cb6bf7e164aba4
      a3/
        8bee1c334273b98444316dae6f5a4dd976fe8f
      a5/
        6dc22629cb8a18bfe06b3b2ced358c6c0349f7
      a6/
        313cf79d983ef5f1b94cf98f1b82bc3e195cb9
        34e73733458decfe57a827632c8c5c04d9f7bd
      ab/
        1847ae9bc81072cad8543bdf2f712634140e93
      ac/
        ba9438c351b9b7e81b7f798d0c31701d187afd
        ec20048019e5bb3d603aca66eee1579c0c8258
      ad/
        1e522f3574902681ce4ba28cc3f3fb10b385d0
        732d52e22bb4b642e1e478f81f76999a11a50b
        8b328e4fe7733669009d109a2f98c3d8045ac8
        9bfa93dc472293eed014f35a489f2c62ba8004
        dd1220fa8f4b5ba8870252f49ebffc20cf1f61
      af/
        08c3e0fab9cefd7b0564c0dcd39b2b1eb706e1
        3e222f83c95fd7e5be16b2ccc9c760ff6f0144
      b0/
        13e42aaa746ae5ac3b8b7557208c120c62ab1f
        b94918d277b15877f15c6e346eecb6c80866a9
      b2/
        80bd1cade407b8d10dc29b675784f3652caf92
      b4/
        1ca4bc8c7a601024ba802b00d96d399e454bb5
        e0a7359b01fe8219b922a9c3ec09d7429e33ad
      b5/
        64d9d7169356947c41c1fb2ea39ec1f4e4fc66
      b6/
        3308625dd39636664a0e63f38630fa36e673c1
      b8/
        1822996b64120a09fb89160ef7f19d790bb914
      ba/
        9c36cb748d483253a172caba0d43f550cdd911
      bb/
        19ca629128d03524845b581f7ab84aa2c82e9b
      bc/
        7a4a7b52c5a2b2527c154c398b6f1d942cdc1c
      bd/
        676972241cf04739ecaa434c6d745328ebafb2
      c0/
        653ee6bf94f3157684b24677b27307a66f2d86
        66097e655fb9622968fb11d7653593f7d72496
        e71319480ba124e4fc1d63f597ba9e05bb9f11
      c3/
        3fc077170ab1e8935641f11d4d3ca067117bb8
      c7/
        05ed4bf9d3b8cf290a13881f48966341fe847e
        5c7e59d2a77e0006fea080ba95bb9c844182aa
      c8/
        4933cb2220595604e6b9f87f2f9970bb353d65
        d5a885174f905c20ea68ea4307f41ee9ddaff0
      cb/
        3cc102916ce74fdfa2d04f53b3076fb9be3174
      cf/
        6ec6f875415bffe0e2ae770fbb28e5f2b13e6e
      d2/
        eea41ebd13345d8f0160a973a1a9d0ab806ac4
      d3/
        ac4dcb0f57d67b24544757c75ea3e23033e89d
      e1/
        1d79674a08ae4852d707045900a3f062a85d7f
        35e74ed99f8efed59008455801ab615853c96b
      e3/
        4a17f42f6570f63d6b21c65049912794799bd9
      e4/
        212ef42edf4d093192751d465f137a90b7ce84
      e6/
        9de29bb2d1d6434b8b29ae775ad8c2e48c5391
      ea/
        4b3fba796b309aa7992348e7b42e1542a6381d
      f1/
        45223516f3fb989aab17a14499437ea308611b
      f3/
        0c08d0c5c27c0c24b332e95c26a35e6661a99c
        2cd7194307814da1a1c2daf44e33b51adf3c2b
      f5/
        4e6fbdc464e16baaefd0a6ffd2741662e7048f
      f6/
        09d0ca4749fc30e4d203ea48a78b7efbbfcd5b
        0d9fa416289e374934aaf1684fa07d2d7365e8
        c9db3f71e67da6966c932e3d658bc73a3ae7a8
      fa/
        592e26aee0d5d2c7052385d16df43256302ecf
      fc/
        52bebb86c1a9c777caaa8d8a5fc44cef72261f
      fd/
        b0248ed7db810c369a1e4043d8a4f4644275cc
    refs/
      agents/
        c4c45469-68c1-43e3-994a-621cf5890b45/
          checkpoints/
            turn/
              0
      cline/
        checkpoints/
          1795987627747_pm1gw/
            1
          1795987895924_70jww/
            1
          1795988186796_yf4cc/
            1
            2
            3
            4
            5
            6
      heads/
        master
    COMMIT_EDITMSG
    config
    description
    HEAD
    index
  routes/
    patientRecords.ts
  src/
    components/
      AdminPanel.tsx
      apply-fix.ps1
      Auth.tsx
      ChatWidget.tsx
      DoctorDashboard.tsx
      DoctorNotificationBell.tsx
      LiveCallModal.tsx
      MedicalChatbotPanel.tsx
      NotificationBell.tsx
      PatientDoctorChat.tsx
      PatientNotificationBell.tsx
      PatientView.tsx
      VoiceCallModal.tsx
    hooks/
      useLiveCall.ts
      useNotifications.ts
    lib/
      socket.ts
      speech-recognition.ts
    security/
      access-control.ts
      auth-config.ts
      diagnosis-review.ts
      gemini-analysis.ts
    App.tsx
    index.css
    main.tsx
    types.ts
    vite-env.d.ts
  tests/
    access-control.test.ts
    api-authorization.test.ts
    auth-config.test.ts
    chat-ui.test.ts
    diagnosis-review.test.ts
    doctor-verification.test.ts
    gemini-analysis.test.ts
    speech-recognition.test.ts
  .gitignore
  %TEMP%
  ai-models.routes.js
  AIModel.model.ts
  Appointment.model.ts
  appointments.routes.js
  audit-logs.routes.js
  AuditLog.model.ts
  auth.routes.js
  diagnoses.routes.js
  Diagnosis.model.ts
  display_metrics.py
  Doctor.model.ts
  doctors.routes.js
  examinations.routes.js
  first-part.txt
  FollowUp.model.ts
  followups.routes.js
  index.html
  MedicalExamination.model.ts
  MedicalReport.model.ts
  metadata.json
  middleware.js
  models
  Notification.model.ts
  notifications.routes.js
  output.txt
  package.json
  Patient.model.ts
  patients.routes.js
  Prescription.model.ts
  prescriptions.routes.js
  Referral.model.ts
  referrals.routes.js
  reports.routes.js
  run_test.bat
  SECURITY-REVIEW.md
  server.js
  server.ts
  STAGE4_PLAN.md
  test_server.ps1
  test-audio.mjs
  TODO_DB_MIGRATION_TRACKING.md
  TODO_DB_MIGRATION.md
  tsconfig.json
  tsconfig.tsbuildinfo
  vercel.json
  vite.config.ts
````

# Files

## File: graduation-project-main/.git/hooks/applypatch-msg.sample
````
#!/bin/sh
#
# An example hook script to check the commit log message taken by
# applypatch from an e-mail message.
#
# The hook should exit with non-zero status after issuing an
# appropriate message if it wants to stop the commit.  The hook is
# allowed to edit the commit message file.
#
# To enable this hook, rename this file to "applypatch-msg".

. git-sh-setup
commitmsg="$(git rev-parse --git-path hooks/commit-msg)"
test -x "$commitmsg" && exec "$commitmsg" ${1+"$@"}
:
````

## File: graduation-project-main/.git/hooks/commit-msg.sample
````
#!/bin/sh
#
# An example hook script to check the commit log message.
# Called by "git commit" with one argument, the name of the file
# that has the commit message.  The hook should exit with non-zero
# status after issuing an appropriate message if it wants to stop the
# commit.  The hook is allowed to edit the commit message file.
#
# To enable this hook, rename this file to "commit-msg".

# Uncomment the below to add a Signed-off-by line to the message.
# Doing this in a hook is a bad idea in general, but the prepare-commit-msg
# hook is more suited to it.
#
# SOB=$(git var GIT_AUTHOR_IDENT | sed -n 's/^\(.*>\).*$/Signed-off-by: \1/p')
# grep -qs "^$SOB" "$1" || echo "$SOB" >> "$1"

# This example catches duplicate Signed-off-by lines and messages that
# would confuse 'git am'.

ret=0

test "" = "$(grep '^Signed-off-by: ' "$1" |
	 sort | uniq -c | sed -e '/^[ 	]*1[ 	]/d')" || {
	echo >&2 Duplicate Signed-off-by lines.
	ret=1
}

comment_re="$(
	{
		git config --get-regexp "^core\.comment(char|string)\$" ||
			echo '#'
	} | sed -n -e '
		${
			s/^[^ ]* //
			s|[][*./\]|\\&|g
			s/^auto$/[#;@!$%^&|:]/
			p
		}'
)"
scissors_line="^${comment_re} -\{8,\} >8 -\{8,\}\$"
comment_line="^${comment_re}.*"
blank_line='^[ 	]*$'
# Disallow lines starting with "diff -" or "Index: " in the body of the
# message. Stop looking if we see a scissors line.
line="$(sed -n -e "
	# Skip comments and blank lines at the start of the file.
	/${scissors_line}/q
	/${comment_line}/d
	/${blank_line}/d
	# The first paragraph will become the subject header so
	# does not need to be checked.
	: subject
	n
	/${scissors_line}/q
	/${blank_line}/!b subject
	# Check the body of the message for problematic
	# prefixes.
	: body
	n
	/${scissors_line}/q
	/${comment_line}/b body
	/^diff -/{p;q;}
	/^Index: /{p;q;}
	b body
	" "$1")"
if test -n "$line"
then
	echo >&2 "Message contains a diff that will confuse 'git am'."
	echo >&2 "To fix this indent the diff."
	ret=1
fi

exit $ret
````

## File: graduation-project-main/.git/hooks/fsmonitor-watchman.sample
````
#!/usr/bin/perl

use strict;
use warnings;
use IPC::Open2;

# An example hook script to integrate Watchman
# (https://facebook.github.io/watchman/) with git to speed up detecting
# new and modified files.
#
# The hook is passed a version (currently 2) and last update token
# formatted as a string and outputs to stdout a new update token and
# all files that have been modified since the update token. Paths must
# be relative to the root of the working tree and separated by a single NUL.
#
# To enable this hook, rename this file to "query-watchman" and set
# 'git config core.fsmonitor .git/hooks/query-watchman'
#
my ($version, $last_update_token) = @ARGV;

# Uncomment for debugging
# print STDERR "$0 $version $last_update_token\n";

# Check the hook interface version
if ($version ne 2) {
	die "Unsupported query-fsmonitor hook version '$version'.\n" .
	    "Falling back to scanning...\n";
}

my $git_work_tree = get_working_dir();

my $json_pkg;
eval {
	require JSON::XS;
	$json_pkg = "JSON::XS";
	1;
} or do {
	require JSON::PP;
	$json_pkg = "JSON::PP";
};

launch_watchman();

sub launch_watchman {
	my $o = watchman_query();
	if (is_work_tree_watched($o)) {
		output_result($o->{clock}, @{$o->{files}});
	}
}

sub output_result {
	my ($clockid, @files) = @_;

	# Uncomment for debugging watchman output
	# open (my $fh, ">", ".git/watchman-output.out");
	# binmode $fh, ":utf8";
	# print $fh "$clockid\n@files\n";
	# close $fh;

	binmode STDOUT, ":utf8";
	print $clockid;
	print "\0";
	local $, = "\0";
	print @files;
}

sub watchman_clock {
	my $response = qx/watchman clock "$git_work_tree"/;
	die "Failed to get clock id on '$git_work_tree'.\n" .
		"Falling back to scanning...\n" if $? != 0;

	return $json_pkg->new->utf8->decode($response);
}

sub watchman_query {
	my $pid = open2(\*CHLD_OUT, \*CHLD_IN, 'watchman -j --no-pretty')
	or die "open2() failed: $!\n" .
	"Falling back to scanning...\n";

	# In the query expression below we're asking for names of files that
	# changed since $last_update_token but not from the .git folder.
	#
	# To accomplish this, we're using the "since" generator to use the
	# recency index to select candidate nodes and "fields" to limit the
	# output to file names only. Then we're using the "expression" term to
	# further constrain the results.
	my $last_update_line = "";
	if (substr($last_update_token, 0, 1) eq "c") {
		$last_update_token = "\"$last_update_token\"";
		$last_update_line = qq[\n"since": $last_update_token,];
	}
	my $query = <<"	END";
		["query", "$git_work_tree", {$last_update_line
			"fields": ["name"],
			"expression": ["not", ["dirname", ".git"]]
		}]
	END

	# Uncomment for debugging the watchman query
	# open (my $fh, ">", ".git/watchman-query.json");
	# print $fh $query;
	# close $fh;

	print CHLD_IN $query;
	close CHLD_IN;
	my $response = do {local $/; <CHLD_OUT>};

	# Uncomment for debugging the watch response
	# open ($fh, ">", ".git/watchman-response.json");
	# print $fh $response;
	# close $fh;

	die "Watchman: command returned no output.\n" .
	"Falling back to scanning...\n" if $response eq "";
	die "Watchman: command returned invalid output: $response\n" .
	"Falling back to scanning...\n" unless $response =~ /^\{/;

	return $json_pkg->new->utf8->decode($response);
}

sub is_work_tree_watched {
	my ($output) = @_;
	my $error = $output->{error};
	if ($error and $error =~ m/unable to resolve root .* directory (.*) is not watched/) {
		my $response = qx/watchman watch "$git_work_tree"/;
		die "Failed to make watchman watch '$git_work_tree'.\n" .
		    "Falling back to scanning...\n" if $? != 0;
		$output = $json_pkg->new->utf8->decode($response);
		$error = $output->{error};
		die "Watchman: $error.\n" .
		"Falling back to scanning...\n" if $error;

		# Uncomment for debugging watchman output
		# open (my $fh, ">", ".git/watchman-output.out");
		# close $fh;

		# Watchman will always return all files on the first query so
		# return the fast "everything is dirty" flag to git and do the
		# Watchman query just to get it over with now so we won't pay
		# the cost in git to look up each individual file.
		my $o = watchman_clock();
		$error = $o->{error};

		die "Watchman: $error.\n" .
		"Falling back to scanning...\n" if $error;

		output_result($o->{clock}, ("/"));
		return 0;
	}

	die "Watchman: $error.\n" .
	"Falling back to scanning...\n" if $error;

	return 1;
}

sub get_working_dir {
	my $working_dir;
	if ($^O =~ 'msys' || $^O =~ 'cygwin') {
		$working_dir = Win32::GetCwd();
		$working_dir =~ tr/\\/\//;
	} else {
		require Cwd;
		$working_dir = Cwd::cwd();
	}

	return $working_dir;
}
````

## File: graduation-project-main/.git/hooks/post-update.sample
````
#!/bin/sh
#
# An example hook script to prepare a packed repository for use over
# dumb transports.
#
# To enable this hook, rename this file to "post-update".

exec git update-server-info
````

## File: graduation-project-main/.git/hooks/pre-applypatch.sample
````
#!/bin/sh
#
# An example hook script to verify what is about to be committed
# by applypatch from an e-mail message.
#
# The hook should exit with non-zero status after issuing an
# appropriate message if it wants to stop the commit.
#
# To enable this hook, rename this file to "pre-applypatch".

. git-sh-setup
precommit="$(git rev-parse --git-path hooks/pre-commit)"
test -x "$precommit" && exec "$precommit" ${1+"$@"}
:
````

## File: graduation-project-main/.git/hooks/pre-commit.sample
````
#!/bin/sh
#
# An example hook script to verify what is about to be committed.
# Called by "git commit" with no arguments.  The hook should
# exit with non-zero status after issuing an appropriate message if
# it wants to stop the commit.
#
# To enable this hook, rename this file to "pre-commit".

if git rev-parse --verify HEAD >/dev/null 2>&1
then
	against=HEAD
else
	# Initial commit: diff against an empty tree object
	against=$(git hash-object -t tree /dev/null)
fi

# If you want to allow non-ASCII filenames set this variable to true.
allownonascii=$(git config --type=bool hooks.allownonascii)

# Redirect output to stderr.
exec 1>&2

# Cross platform projects tend to avoid non-ASCII filenames; prevent
# them from being added to the repository. We exploit the fact that the
# printable range starts at the space character and ends with tilde.
if [ "$allownonascii" != "true" ] &&
	# Note that the use of brackets around a tr range is ok here, (it's
	# even required, for portability to Solaris 10's /usr/bin/tr), since
	# the square bracket bytes happen to fall in the designated range.
	test $(git diff-index --cached --name-only --diff-filter=A -z $against |
	  LC_ALL=C tr -d '[ -~]\0' | wc -c) != 0
then
	cat <<\EOF
Error: Attempt to add a non-ASCII file name.

This can cause problems if you want to work with people on other platforms.

To be portable it is advisable to rename the file.

If you know what you are doing you can disable this check using:

  git config hooks.allownonascii true
EOF
	exit 1
fi

# If there are whitespace errors, print the offending file names and fail.
exec git diff-index --check --cached $against --
````

## File: graduation-project-main/.git/hooks/pre-merge-commit.sample
````
#!/bin/sh
#
# An example hook script to verify what is about to be committed.
# Called by "git merge" with no arguments.  The hook should
# exit with non-zero status after issuing an appropriate message to
# stderr if it wants to stop the merge commit.
#
# To enable this hook, rename this file to "pre-merge-commit".

. git-sh-setup
test -x "$GIT_DIR/hooks/pre-commit" &&
        exec "$GIT_DIR/hooks/pre-commit"
:
````

## File: graduation-project-main/.git/hooks/pre-push.sample
````
#!/bin/sh

# An example hook script to verify what is about to be pushed.  Called by "git
# push" after it has checked the remote status, but before anything has been
# pushed.  If this script exits with a non-zero status nothing will be pushed.
#
# This hook is called with the following parameters:
#
# $1 -- Name of the remote to which the push is being done
# $2 -- URL to which the push is being done
#
# If pushing without using a named remote those arguments will be equal.
#
# Information about the commits which are being pushed is supplied as lines to
# the standard input in the form:
#
#   <local ref> <local oid> <remote ref> <remote oid>
#
# This sample shows how to prevent push of commits where the log message starts
# with "WIP" (work in progress).

remote="$1"
url="$2"

zero=$(git hash-object --stdin </dev/null | tr '[0-9a-f]' '0')

while read local_ref local_oid remote_ref remote_oid
do
	if test "$local_oid" = "$zero"
	then
		# Handle delete
		:
	else
		if test "$remote_oid" = "$zero"
		then
			# New branch, examine all commits
			range="$local_oid"
		else
			# Update to existing branch, examine new commits
			range="$remote_oid..$local_oid"
		fi

		# Check for WIP commit
		commit=$(git rev-list -n 1 --grep '^WIP' "$range")
		if test -n "$commit"
		then
			echo >&2 "Found WIP commit in $local_ref, not pushing"
			exit 1
		fi
	fi
done

exit 0
````

## File: graduation-project-main/.git/hooks/pre-rebase.sample
````
#!/bin/sh
#
# Copyright (c) 2006, 2008 Junio C Hamano
#
# The "pre-rebase" hook is run just before "git rebase" starts doing
# its job, and can prevent the command from running by exiting with
# non-zero status.
#
# The hook is called with the following parameters:
#
# $1 -- the upstream the series was forked from.
# $2 -- the branch being rebased (or empty when rebasing the current branch).
#
# This sample shows how to prevent topic branches that are already
# merged to 'next' branch from getting rebased, because allowing it
# would result in rebasing already published history.

publish=next
basebranch="$1"
if test "$#" = 2
then
	topic="refs/heads/$2"
else
	topic=`git symbolic-ref HEAD` ||
	exit 0 ;# we do not interrupt rebasing detached HEAD
fi

case "$topic" in
refs/heads/??/*)
	;;
*)
	exit 0 ;# we do not interrupt others.
	;;
esac

# Now we are dealing with a topic branch being rebased
# on top of master.  Is it OK to rebase it?

# Does the topic really exist?
git show-ref -q "$topic" || {
	echo >&2 "No such branch $topic"
	exit 1
}

# Is topic fully merged to master?
not_in_master=`git rev-list --pretty=oneline ^master "$topic"`
if test -z "$not_in_master"
then
	echo >&2 "$topic is fully merged to master; better remove it."
	exit 1 ;# we could allow it, but there is no point.
fi

# Is topic ever merged to next?  If so you should not be rebasing it.
only_next_1=`git rev-list ^master "^$topic" ${publish} | sort`
only_next_2=`git rev-list ^master           ${publish} | sort`
if test "$only_next_1" = "$only_next_2"
then
	not_in_topic=`git rev-list "^$topic" master`
	if test -z "$not_in_topic"
	then
		echo >&2 "$topic is already up to date with master"
		exit 1 ;# we could allow it, but there is no point.
	else
		exit 0
	fi
else
	not_in_next=`git rev-list --pretty=oneline ^${publish} "$topic"`
	/usr/bin/perl -e '
		my $topic = $ARGV[0];
		my $msg = "* $topic has commits already merged to public branch:\n";
		my (%not_in_next) = map {
			/^([0-9a-f]+) /;
			($1 => 1);
		} split(/\n/, $ARGV[1]);
		for my $elem (map {
				/^([0-9a-f]+) (.*)$/;
				[$1 => $2];
			} split(/\n/, $ARGV[2])) {
			if (!exists $not_in_next{$elem->[0]}) {
				if ($msg) {
					print STDERR $msg;
					undef $msg;
				}
				print STDERR " $elem->[1]\n";
			}
		}
	' "$topic" "$not_in_next" "$not_in_master"
	exit 1
fi

<<\DOC_END

This sample hook safeguards topic branches that have been
published from being rewound.

The workflow assumed here is:

 * Once a topic branch forks from "master", "master" is never
   merged into it again (either directly or indirectly).

 * Once a topic branch is fully cooked and merged into "master",
   it is deleted.  If you need to build on top of it to correct
   earlier mistakes, a new topic branch is created by forking at
   the tip of the "master".  This is not strictly necessary, but
   it makes it easier to keep your history simple.

 * Whenever you need to test or publish your changes to topic
   branches, merge them into "next" branch.

The script, being an example, hardcodes the publish branch name
to be "next", but it is trivial to make it configurable via
$GIT_DIR/config mechanism.

With this workflow, you would want to know:

(1) ... if a topic branch has ever been merged to "next".  Young
    topic branches can have stupid mistakes you would rather
    clean up before publishing, and things that have not been
    merged into other branches can be easily rebased without
    affecting other people.  But once it is published, you would
    not want to rewind it.

(2) ... if a topic branch has been fully merged to "master".
    Then you can delete it.  More importantly, you should not
    build on top of it -- other people may already want to
    change things related to the topic as patches against your
    "master", so if you need further changes, it is better to
    fork the topic (perhaps with the same name) afresh from the
    tip of "master".

Let's look at this example:

		   o---o---o---o---o---o---o---o---o---o "next"
		  /       /           /           /
		 /   a---a---b A     /           /
		/   /               /           /
	       /   /   c---c---c---c B         /
	      /   /   /             \         /
	     /   /   /   b---b C     \       /
	    /   /   /   /             \     /
    ---o---o---o---o---o---o---o---o---o---o---o "master"


A, B and C are topic branches.

 * A has one fix since it was merged up to "next".

 * B has finished.  It has been fully merged up to "master" and "next",
   and is ready to be deleted.

 * C has not merged to "next" at all.

We would want to allow C to be rebased, refuse A, and encourage
B to be deleted.

To compute (1):

	git rev-list ^master ^topic next
	git rev-list ^master        next

	if these match, topic has not merged in next at all.

To compute (2):

	git rev-list master..topic

	if this is empty, it is fully merged to "master".

DOC_END
````

## File: graduation-project-main/.git/hooks/pre-receive.sample
````
#!/bin/sh
#
# An example hook script to make use of push options.
# The example simply echoes all push options that start with 'echoback='
# and rejects all pushes when the "reject" push option is used.
#
# To enable this hook, rename this file to "pre-receive".

if test -n "$GIT_PUSH_OPTION_COUNT"
then
	i=0
	while test "$i" -lt "$GIT_PUSH_OPTION_COUNT"
	do
		eval "value=\$GIT_PUSH_OPTION_$i"
		case "$value" in
		echoback=*)
			echo "echo from the pre-receive-hook: ${value#*=}" >&2
			;;
		reject)
			exit 1
		esac
		i=$((i + 1))
	done
fi
````

## File: graduation-project-main/.git/hooks/prepare-commit-msg.sample
````
#!/bin/sh
#
# An example hook script to prepare the commit log message.
# Called by "git commit" with the name of the file that has the
# commit message, followed by the description of the commit
# message's source.  The hook's purpose is to edit the commit
# message file.  If the hook fails with a non-zero status,
# the commit is aborted.
#
# To enable this hook, rename this file to "prepare-commit-msg".

# This hook includes three examples. The first one removes the
# "# Please enter the commit message..." help message.
#
# The second includes the output of "git diff --name-status -r"
# into the message, just before the "git status" output.  It is
# commented because it doesn't cope with --amend or with squashed
# commits.
#
# The third example adds a Signed-off-by line to the message, that can
# still be edited.  This is rarely a good idea.

COMMIT_MSG_FILE=$1
COMMIT_SOURCE=$2
SHA1=$3

/usr/bin/perl -i.bak -ne 'print unless(m/^. Please enter the commit message/..m/^#$/)' "$COMMIT_MSG_FILE"

# case "$COMMIT_SOURCE,$SHA1" in
#  ,|template,)
#    /usr/bin/perl -i.bak -pe '
#       print "\n" . `git diff --cached --name-status -r`
# 	 if /^#/ && $first++ == 0' "$COMMIT_MSG_FILE" ;;
#  *) ;;
# esac

# SOB=$(git var GIT_COMMITTER_IDENT | sed -n 's/^\(.*>\).*$/Signed-off-by: \1/p')
# git interpret-trailers --in-place --trailer "$SOB" "$COMMIT_MSG_FILE"
# if test -z "$COMMIT_SOURCE"
# then
#   /usr/bin/perl -i.bak -pe 'print "\n" if !$first_line++' "$COMMIT_MSG_FILE"
# fi
````

## File: graduation-project-main/.git/hooks/push-to-checkout.sample
````
#!/bin/sh

# An example hook script to update a checked-out tree on a git push.
#
# This hook is invoked by git-receive-pack(1) when it reacts to git
# push and updates reference(s) in its repository, and when the push
# tries to update the branch that is currently checked out and the
# receive.denyCurrentBranch configuration variable is set to
# updateInstead.
#
# By default, such a push is refused if the working tree and the index
# of the remote repository has any difference from the currently
# checked out commit; when both the working tree and the index match
# the current commit, they are updated to match the newly pushed tip
# of the branch. This hook is to be used to override the default
# behaviour; however the code below reimplements the default behaviour
# as a starting point for convenient modification.
#
# The hook receives the commit with which the tip of the current
# branch is going to be updated:
commit=$1

# It can exit with a non-zero status to refuse the push (when it does
# so, it must not modify the index or the working tree).
die () {
	echo >&2 "$*"
	exit 1
}

# Or it can make any necessary changes to the working tree and to the
# index to bring them to the desired state when the tip of the current
# branch is updated to the new commit, and exit with a zero status.
#
# For example, the hook can simply run git read-tree -u -m HEAD "$1"
# in order to emulate git fetch that is run in the reverse direction
# with git push, as the two-tree form of git read-tree -u -m is
# essentially the same as git switch or git checkout that switches
# branches while keeping the local changes in the working tree that do
# not interfere with the difference between the branches.

# The below is a more-or-less exact translation to shell of the C code
# for the default behaviour for git's push-to-checkout hook defined in
# the push_to_deploy() function in builtin/receive-pack.c.
#
# Note that the hook will be executed from the repository directory,
# not from the working tree, so if you want to perform operations on
# the working tree, you will have to adapt your code accordingly, e.g.
# by adding "cd .." or using relative paths.

if ! git update-index -q --ignore-submodules --refresh
then
	die "Up-to-date check failed"
fi

if ! git diff-files --quiet --ignore-submodules --
then
	die "Working directory has unstaged changes"
fi

# This is a rough translation of:
#
#   head_has_history() ? "HEAD" : EMPTY_TREE_SHA1_HEX
if git cat-file -e HEAD 2>/dev/null
then
	head=HEAD
else
	head=$(git hash-object -t tree --stdin </dev/null)
fi

if ! git diff-index --quiet --cached --ignore-submodules $head --
then
	die "Working directory has staged changes"
fi

if ! git read-tree -u -m "$commit"
then
	die "Could not update working tree to new HEAD"
fi
````

## File: graduation-project-main/.git/hooks/sendemail-validate.sample
````
#!/bin/sh

# An example hook script to validate a patch (and/or patch series) before
# sending it via email.
#
# The hook should exit with non-zero status after issuing an appropriate
# message if it wants to prevent the email(s) from being sent.
#
# To enable this hook, rename this file to "sendemail-validate".
#
# By default, it will only check that the patch(es) can be applied on top of
# the default upstream branch without conflicts in a secondary worktree. After
# validation (successful or not) of the last patch of a series, the worktree
# will be deleted.
#
# The following config variables can be set to change the default remote and
# remote ref that are used to apply the patches against:
#
#   sendemail.validateRemote (default: origin)
#   sendemail.validateRemoteRef (default: HEAD)
#
# Replace the TODO placeholders with appropriate checks according to your
# needs.

validate_cover_letter () {
	file="$1"
	# TODO: Replace with appropriate checks (e.g. spell checking).
	true
}

validate_patch () {
	file="$1"
	# Ensure that the patch applies without conflicts.
	git am -3 "$file" || return
	# TODO: Replace with appropriate checks for this patch
	# (e.g. checkpatch.pl).
	true
}

validate_series () {
	# TODO: Replace with appropriate checks for the whole series
	# (e.g. quick build, coding style checks, etc.).
	true
}

# main -------------------------------------------------------------------------

if test "$GIT_SENDEMAIL_FILE_COUNTER" = 1
then
	remote=$(git config --default origin --get sendemail.validateRemote) &&
	ref=$(git config --default HEAD --get sendemail.validateRemoteRef) &&
	worktree=$(mktemp --tmpdir -d sendemail-validate.XXXXXXX) &&
	git worktree add -fd --checkout "$worktree" "refs/remotes/$remote/$ref" &&
	git config --replace-all sendemail.validateWorktree "$worktree"
else
	worktree=$(git config --get sendemail.validateWorktree)
fi || {
	echo "sendemail-validate: error: failed to prepare worktree" >&2
	exit 1
}

unset GIT_DIR GIT_WORK_TREE
cd "$worktree" &&

if grep -q "^diff --git " "$1"
then
	validate_patch "$1"
else
	validate_cover_letter "$1"
fi &&

if test "$GIT_SENDEMAIL_FILE_COUNTER" = "$GIT_SENDEMAIL_FILE_TOTAL"
then
	git config --unset-all sendemail.validateWorktree &&
	trap 'git worktree remove -ff "$worktree"' EXIT &&
	validate_series
fi
````

## File: graduation-project-main/.git/hooks/update.sample
````
#!/bin/sh
#
# An example hook script to block unannotated tags from entering.
# Called by "git receive-pack" with arguments: refname sha1-old sha1-new
#
# To enable this hook, rename this file to "update".
#
# Config
# ------
# hooks.allowunannotated
#   This boolean sets whether unannotated tags will be allowed into the
#   repository.  By default they won't be.
# hooks.allowdeletetag
#   This boolean sets whether deleting tags will be allowed in the
#   repository.  By default they won't be.
# hooks.allowmodifytag
#   This boolean sets whether a tag may be modified after creation. By default
#   it won't be.
# hooks.allowdeletebranch
#   This boolean sets whether deleting branches will be allowed in the
#   repository.  By default they won't be.
# hooks.denycreatebranch
#   This boolean sets whether remotely creating branches will be denied
#   in the repository.  By default this is allowed.
#

# --- Command line
refname="$1"
oldrev="$2"
newrev="$3"

# --- Safety check
if [ -z "$GIT_DIR" ]; then
	echo "Don't run this script from the command line." >&2
	echo " (if you want, you could supply GIT_DIR then run" >&2
	echo "  $0 <ref> <oldrev> <newrev>)" >&2
	exit 1
fi

if [ -z "$refname" -o -z "$oldrev" -o -z "$newrev" ]; then
	echo "usage: $0 <ref> <oldrev> <newrev>" >&2
	exit 1
fi

# --- Config
allowunannotated=$(git config --type=bool hooks.allowunannotated)
allowdeletebranch=$(git config --type=bool hooks.allowdeletebranch)
denycreatebranch=$(git config --type=bool hooks.denycreatebranch)
allowdeletetag=$(git config --type=bool hooks.allowdeletetag)
allowmodifytag=$(git config --type=bool hooks.allowmodifytag)

# check for no description
projectdesc=$(sed -e '1q' "$GIT_DIR/description")
case "$projectdesc" in
"Unnamed repository"* | "")
	echo "*** Project description file hasn't been set" >&2
	exit 1
	;;
esac

# --- Check types
# if $newrev is 0000...0000, it's a commit to delete a ref.
zero=$(git hash-object --stdin </dev/null | tr '[0-9a-f]' '0')
if [ "$newrev" = "$zero" ]; then
	newrev_type=delete
else
	newrev_type=$(git cat-file -t $newrev)
fi

case "$refname","$newrev_type" in
	refs/tags/*,commit)
		# un-annotated tag
		short_refname=${refname##refs/tags/}
		if [ "$allowunannotated" != "true" ]; then
			echo "*** The un-annotated tag, $short_refname, is not allowed in this repository" >&2
			echo "*** Use 'git tag [ -a | -s ]' for tags you want to propagate." >&2
			exit 1
		fi
		;;
	refs/tags/*,delete)
		# delete tag
		if [ "$allowdeletetag" != "true" ]; then
			echo "*** Deleting a tag is not allowed in this repository" >&2
			exit 1
		fi
		;;
	refs/tags/*,tag)
		# annotated tag
		if [ "$allowmodifytag" != "true" ] && git rev-parse $refname > /dev/null 2>&1
		then
			echo "*** Tag '$refname' already exists." >&2
			echo "*** Modifying a tag is not allowed in this repository." >&2
			exit 1
		fi
		;;
	refs/heads/*,commit)
		# branch
		if [ "$oldrev" = "$zero" -a "$denycreatebranch" = "true" ]; then
			echo "*** Creating a branch is not allowed in this repository" >&2
			exit 1
		fi
		;;
	refs/heads/*,delete)
		# delete branch
		if [ "$allowdeletebranch" != "true" ]; then
			echo "*** Deleting a branch is not allowed in this repository" >&2
			exit 1
		fi
		;;
	refs/remotes/*,commit)
		# tracking branch
		;;
	refs/remotes/*,delete)
		# delete tracking branch
		if [ "$allowdeletebranch" != "true" ]; then
			echo "*** Deleting a tracking branch is not allowed in this repository" >&2
			exit 1
		fi
		;;
	*)
		# Anything else (is there anything else?)
		echo "*** Update hook: unknown type of update to ref $refname of type $newrev_type" >&2
		exit 1
		;;
esac

# --- Finished
exit 0
````

## File: graduation-project-main/.git/info/exclude
````
# git ls-files --others --exclude-from=.git/info/exclude
# Lines that start with '#' are comments.
# For a project mostly in C, the following would be a good set of
# exclude patterns (uncomment them if you want to use them):
# *.[oa]
# *~
````

## File: graduation-project-main/.git/logs/refs/heads/master
````
0000000000000000000000000000000000000000 30550f8a1746c90845f68e398f53bb95b284c661 mohamed hazem <mohamedhazem72004@gmail.com> 1795986552 +0200	commit (initial): checkpoint before stage 4
30550f8a1746c90845f68e398f53bb95b284c661 cb3cc102916ce74fdfa2d04f53b3076fb9be3174 mohamed hazem <mohamedhazem72004@gmail.com> 1795986601 +0200	commit (amend): checkpoint before stage 4
cb3cc102916ce74fdfa2d04f53b3076fb9be3174 7c2f1c47fdbdc560a2c56124fc9651fc274f28a1 mohamed hazem <mohamedhazem72004@gmail.com> 1795986776 +0200	commit: fix server tail, notification bell, socket types
7c2f1c47fdbdc560a2c56124fc9651fc274f28a1 0deca5d12e692172338c24c065dbb0c4c3ed0453 mohamed hazem <mohamedhazem72004@gmail.com> 1795989282 +0200	commit: stage 4: patient records routes
````

## File: graduation-project-main/.git/logs/HEAD
````
0000000000000000000000000000000000000000 30550f8a1746c90845f68e398f53bb95b284c661 mohamed hazem <mohamedhazem72004@gmail.com> 1795986552 +0200	commit (initial): checkpoint before stage 4
30550f8a1746c90845f68e398f53bb95b284c661 cb3cc102916ce74fdfa2d04f53b3076fb9be3174 mohamed hazem <mohamedhazem72004@gmail.com> 1795986601 +0200	commit (amend): checkpoint before stage 4
cb3cc102916ce74fdfa2d04f53b3076fb9be3174 7c2f1c47fdbdc560a2c56124fc9651fc274f28a1 mohamed hazem <mohamedhazem72004@gmail.com> 1795986776 +0200	commit: fix server tail, notification bell, socket types
7c2f1c47fdbdc560a2c56124fc9651fc274f28a1 0deca5d12e692172338c24c065dbb0c4c3ed0453 mohamed hazem <mohamedhazem72004@gmail.com> 1795989282 +0200	commit: stage 4: patient records routes
````

## File: graduation-project-main/.git/refs/agents/c4c45469-68c1-43e3-994a-621cf5890b45/checkpoints/turn/0
````
37bf633913b1e2d59c2aac58a3f7ece70ac93a66
````

## File: graduation-project-main/.git/refs/cline/checkpoints/1795987627747_pm1gw/1
````
f54e6fbdc464e16baaefd0a6ffd2741662e7048f
````

## File: graduation-project-main/.git/refs/cline/checkpoints/1795987895924_70jww/1
````
fdb0248ed7db810c369a1e4043d8a4f4644275cc
````

## File: graduation-project-main/.git/refs/cline/checkpoints/1795988186796_yf4cc/1
````
b41ca4bc8c7a601024ba802b00d96d399e454bb5
````

## File: graduation-project-main/.git/refs/cline/checkpoints/1795988186796_yf4cc/2
````
f60d9fa416289e374934aaf1684fa07d2d7365e8
````

## File: graduation-project-main/.git/refs/cline/checkpoints/1795988186796_yf4cc/3
````
744bb5c81f37a26301d3a6f1a643386ec5e69e35
````

## File: graduation-project-main/.git/refs/cline/checkpoints/1795988186796_yf4cc/4
````
f609d0ca4749fc30e4d203ea48a78b7efbbfcd5b
````

## File: graduation-project-main/.git/refs/cline/checkpoints/1795988186796_yf4cc/5
````
8d3a4d4b48c0713187929fe2a85a837a43838bf3
````

## File: graduation-project-main/.git/refs/cline/checkpoints/1795988186796_yf4cc/6
````
950b5070c12c1cd4899afc4e86829ae64208f99d
````

## File: graduation-project-main/.git/refs/heads/master
````
0deca5d12e692172338c24c065dbb0c4c3ed0453
````

## File: graduation-project-main/.git/COMMIT_EDITMSG
````
stage 4: patient records routes
````

## File: graduation-project-main/.git/config
````
[core]
	repositoryformatversion = 0
	filemode = false
	bare = false
	logallrefupdates = true
	symlinks = false
	ignorecase = true
````

## File: graduation-project-main/.git/description
````
Unnamed repository; edit this file 'description' to name the repository.
````

## File: graduation-project-main/.git/HEAD
````
ref: refs/heads/master
````

## File: graduation-project-main/routes/patientRecords.ts
````typescript
import type express from "express";
import { UserRole } from "../src/types";
import type { MedicalScan } from "../src/types";
import type { DiagnosisReview } from "../src/security/diagnosis-review";

/**
 * Everything this module needs from server.ts is injected, so it does not
 * touch storage, authentication or notification code directly.
 */
export interface PatientRecordDeps {
  requireAuth: express.RequestHandler;
  /** Existing helper: approved doctor + assigned, or own patient, or admin. */
  hasPatientAccess(authUser: any, patientId: string): Promise<boolean>;
  /** Existing helper: specialty filter for an already-authorized doctor. */
  isScanAccessibleToDoctor(authUser: any, scan: any): boolean;
  findPatientById(patientId: string): Promise<any | null>;
  listScansForPatient(patientId: string): Promise<MedicalScan[]>;
  listReviewsForScan(scanId: string): Promise<DiagnosisReview[]>;
  getMedicalHistory(patient: any): Promise<unknown[]> | unknown[];
}

const ID_PATTERN = /^[A-Za-z0-9_-]{1,64}$/;

type AuthedRequest = express.Request & { authUser?: any };

function byNewest(a: { uploadedAt?: string }, b: { uploadedAt?: string }) {
  return String(b.uploadedAt || "").localeCompare(String(a.uploadedAt || ""));
}

export function registerPatientRecordRoutes(app: express.Express, deps: PatientRecordDeps): void {
  /**
   * Shared gate. Returns the patient when the caller may read their records,
   * or null after sending the error response.
   *  400 bad id format | 404 unknown patient (admin only) | 403 not allowed
   * Non-admin callers get 403 for unknown ids too, so ids cannot be probed.
   */
  async function authorize(req: AuthedRequest, res: express.Response): Promise<any | null> {
    const authUser = req.authUser;
    const patientId = String(req.params.patientId || "");

    if (!authUser) {
      res.status(401).json({ error: "يجب تسجيل الدخول أولاً." });
      return null;
    }
    if (!ID_PATTERN.test(patientId)) {
      res.status(400).json({ error: "معرّف المريض غير صالح." });
      return null;
    }

    const patient = await deps.findPatientById(patientId);
    if (authUser.role === UserRole.ADMIN && !patient) {
      res.status(404).json({ error: "المريض غير موجود." });
      return null;
    }
    if (!(await deps.hasPatientAccess(authUser, patientId)) || !patient) {
      res.status(403).json({ error: "لا تملك صلاحية الاطلاع على سجلات هذا المريض." });
      return null;
    }
    return patient;
  }

  /** Scans the caller may see: assigned doctors are further filtered by specialty. */
  async function visibleScans(authUser: any, patientId: string): Promise<MedicalScan[]> {
    const all = await deps.listScansForPatient(patientId);
    return all
      .filter((scan) => deps.isScanAccessibleToDoctor(authUser, scan))
      .sort(byNewest);
  }

  function patientSummary(patient: any) {
    return {
      id: patient.id,
      name: patient.name,
      age: patient.age ?? null,
      gender: patient.gender ?? null,
    };
  }

  // 1) Medical history
  app.get("/api/patients/:patientId/medical-history", deps.requireAuth, async (req, res) => {
    try {
      const patient = await authorize(req as AuthedRequest, res);
      if (!patient) return;
      const history = await deps.getMedicalHistory(patient);
      return res.json({
        patient: patientSummary(patient),
        history: Array.isArray(history) ? history : [],
      });
    } catch (error) {
      console.error("medical-history route error:", error);
      return res.status(500).json({ error: "تعذر تحميل التاريخ الطبي." });
    }
  });

  // 2) Scans
  app.get("/api/patients/:patientId/scans", deps.requireAuth, async (req, res) => {
    try {
      const patient = await authorize(req as AuthedRequest, res);
      if (!patient) return;
      const scans = await visibleScans((req as AuthedRequest).authUser, patient.id);
      return res.json({ patient: patientSummary(patient), scans });
    } catch (error) {
      console.error("scans route error:", error);
      return res.status(500).json({ error: "تعذر تحميل الفحوصات." });
    }
  });

  // 3) Diagnoses (AI result + physician review history, without the image)
  app.get("/api/patients/:patientId/diagnoses", deps.requireAuth, async (req, res) => {
    try {
      const patient = await authorize(req as AuthedRequest, res);
      if (!patient) return;
      const scans = await visibleScans((req as AuthedRequest).authUser, patient.id);
      const diagnoses = await Promise.all(
        scans.map(async (scan) => ({
          scanId: scan.id,
          scanType: scan.scanType,
          specialty: scan.specialty ?? null,
          uploadedAt: scan.uploadedAt,
          status: scan.status,
          approvalStatus: scan.approvalStatus ?? null,
          result: scan.result ?? null,
          reviews: await deps.listReviewsForScan(scan.id),
        }))
      );
      return res.json({ patient: patientSummary(patient), diagnoses });
    } catch (error) {
      console.error("diagnoses route error:", error);
      return res.status(500).json({ error: "تعذر تحميل التشخيصات." });
    }
  });
}
````

## File: graduation-project-main/src/components/AdminPanel.tsx
````typescript
import { useState, useEffect } from "react";
import { User, UserRole, MedicalScan } from "../types";
import { 
  ShieldAlert, Settings, HardDrive, Cpu, Terminal, Users, 
  Activity, RefreshCcw, Search, Eye, Radio, Sparkles, Check, Ban, RotateCcw
} from "lucide-react";

interface AdminPanelProps {
  user: User;
}

interface AuditLogRecord {
  id: string;
  actorName: string;
  actorRole: string;
  action: string;
  entity: string;
  entityId: string;
  createdAt: string;
}

interface DoctorVerificationRequest {
  id: string;
  doctorId: string;
  doctorName: string;
  email: string;
  specialty: string;
  specialtyLabel: string;
  licenseNumber: string;
  professionalInfo: string;
  yearsOfExperience: number;
  documents: Array<{ name: string; mimeType: string; dataUrl: string; uploadedAt: string }>;
  status: "pending" | "under_review" | "approved" | "rejected" | "more_info";
  reviewerName?: string;
  reviewerNote?: string;
  rejectionReason?: string;
  submittedAt: string;
  updatedAt: string;
  decisions: Array<{ action: string; adminName?: string; note?: string; reason?: string; createdAt: string }>;
}

interface AdminDoctor {
  id: string;
  name: string;
  email: string;
  specialty?: string;
  specialtyLabel?: string;
  qualifications?: string;
  certifications?: string[];
  verificationStatus: "pending" | "approved" | "rejected" | "suspended";
  rejectionReason?: string;
  latestVerification?: {
    documents?: Array<{ name: string; dataUrl: string }>;
  } | null;
}

export default function AdminPanel({ user }: AdminPanelProps) {
  const [usersList, setUsersList] = useState<User[]>([]);
  const [scansCount, setScansCount] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [logs, setLogs] = useState<AuditLogRecord[]>([]);
  const [logsError, setLogsError] = useState<string | null>(null);
  const [verificationRequests, setVerificationRequests] = useState<DoctorVerificationRequest[]>([]);
  const [verificationTotal, setVerificationTotal] = useState(0);
  const [verificationStatus, setVerificationStatus] = useState("all");
  const [verificationSearch, setVerificationSearch] = useState("");
  const [verificationPage, setVerificationPage] = useState(1);
  const [selectedVerification, setSelectedVerification] = useState<DoctorVerificationRequest | null>(null);
  const [reviewNote, setReviewNote] = useState("");
  const [rejectionReason, setRejectionReason] = useState("");
  const [doctorAccounts, setDoctorAccounts] = useState<AdminDoctor[]>([]);
  const [doctorFilterStatus, setDoctorFilterStatus] = useState("pending");
  const [doctorAccountsError, setDoctorAccountsError] = useState<string | null>(null);

  const fetchUsers = () => {
    setLoading(true);
    fetch("/api/patients") // Patients fetch is unified
      .then(res => res.json())
      .then(patList => {
        // Fetch all preset accounts
        const allUsersList = [...patList];
        
        // Let's add standard doctor / admin profiles manually since they reside in static memory on the server
        const presets = [
          {
            id: "doc-1",
            email: "doctor@medical.ai",
            name: "د. أحمد إبراهيم",
            role: UserRole.DOCTOR,
            avatarUrl: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=120&auto=format&fit=crop",
            specialty: "أخصائي أمراض الصدر والرئة",
            phone: "01002345678"
          },
          {
            id: "admin-1",
            email: "admin@medical.ai",
            name: "م. كريم مصطفى",
            role: UserRole.ADMIN,
            avatarUrl: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?q=80&w=120&auto=format&fit=crop"
          }
        ];

        // Merge keeping uniqueness
        presets.forEach(p => {
          if (!allUsersList.some(u => u.email === p.email)) {
            allUsersList.push(p);
          }
        });

        setUsersList(allUsersList);
      })
      .catch(err => console.error(err))
      .finally(() => setLoading(false));

    fetch("/api/scans")
      .then(res => res.json())
      .then(data => setScansCount(data.length))
      .catch(err => console.error(err));
  };

  const fetchLogs = () => {
    fetch("/api/audit-logs")
      .then(async res => {
        if (!res.ok) throw new Error("تعذر تحميل سجل التدقيق.");
        return res.json();
      })
      .then((records: AuditLogRecord[]) => {
        setLogs(records);
        setLogsError(null);
      })
      .catch(err => setLogsError(err.message || "تعذر تحميل سجل التدقيق."));
  };

  const fetchVerifications = async (page = verificationPage) => {
    const params = new URLSearchParams({
      page: String(page),
      pageSize: "10",
      status: verificationStatus,
      search: verificationSearch
    });
    const response = await fetch(`/api/admin/doctor-verifications?${params}`);
    if (!response.ok) throw new Error("تعذر تحميل طلبات التحقق.");
    const data = await response.json();
    setVerificationRequests(data.requests);
    setVerificationTotal(data.total);
  };

  const fetchDoctorAccounts = async () => {
    const response = await fetch(`/api/admin/doctors?status=${encodeURIComponent(doctorFilterStatus)}`);
    if (!response.ok) throw new Error("تعذر تحميل حسابات الأطباء.");
    setDoctorAccounts(await response.json());
    setDoctorAccountsError(null);
  };

  const updateDoctorStatus = async (doctor: AdminDoctor, status: "approved" | "rejected" | "suspended") => {
    const actionLabel = status === "approved" ? "اعتماد" : status === "rejected" ? "رفض" : "تعليق";
    if (!window.confirm(`هل أنت متأكد من ${actionLabel} حساب الطبيب ${doctor.name}؟`)) return;
    const reason = status === "rejected" ? window.prompt("اكتب سبب رفض الطبيب:")?.trim() || "" : "";
    if (status === "rejected" && !reason) {
      alert("سبب رفض الطبيب مطلوب.");
      return;
    }

    const response = await fetch(`/api/admin/doctors/${encodeURIComponent(doctor.id)}/status`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status, reason })
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "تعذر تحديث حالة الطبيب.");
    await fetchDoctorAccounts();
  };

  const openVerification = async (id: string) => {
    const response = await fetch(`/api/admin/doctor-verifications/${id}`);
    if (!response.ok) throw new Error("تعذر تحميل تفاصيل الطلب.");
    const data = await response.json();
    setSelectedVerification(data);
    setReviewNote(data.reviewerNote || "");
    setRejectionReason(data.rejectionReason || "");
  };

  const submitVerificationDecision = async (action: "approved" | "rejected" | "more_info") => {
    if (!selectedVerification) return;
    if (action !== "more_info" && !window.confirm(
      action === "approved" ? "هل أنت متأكد من اعتماد هذا الطبيب؟" : "هل أنت متأكد من رفض هذا الطبيب؟"
    )) return;
    if (action === "rejected" && !rejectionReason.trim()) {
      alert("سبب رفض الطلب مطلوب.");
      return;
    }
    if (action === "more_info" && !reviewNote.trim()) {
      alert("يرجى كتابة المعلومات الإضافية المطلوبة.");
      return;
    }
    const response = await fetch(`/api/admin/doctor-verifications/${selectedVerification.id}/decision`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action,
        note: reviewNote,
        reason: rejectionReason
      })
    });
    if (!response.ok) {
      const data = await response.json();
      throw new Error(data.error || "تعذر حفظ قرار التحقق.");
    }
    const updated = await response.json();
    setSelectedVerification(updated);
    await fetchVerifications(verificationPage);
    await fetchDoctorAccounts();
  };

  useEffect(() => {
    fetchUsers();
    fetchLogs();
    fetchVerifications(1).catch(console.error);
    fetchDoctorAccounts().catch((error: Error) => setDoctorAccountsError(error.message));
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => fetchVerifications(verificationPage).catch(console.error), 250);
    return () => clearTimeout(timer);
  }, [verificationStatus, verificationSearch, verificationPage]);

  useEffect(() => {
    fetchDoctorAccounts().catch((error: Error) => setDoctorAccountsError(error.message));
  }, [doctorFilterStatus]);

  const handleRefresh = () => {
    fetchUsers();
    fetchLogs();
    fetchVerifications(verificationPage).catch(console.error);
    fetchDoctorAccounts().catch((error: Error) => setDoctorAccountsError(error.message));
  };

  const filteredUsers = usersList.filter(u => 
    u.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    u.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    u.role.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6 text-right font-sans" dir="rtl">
      
      {/* Top Welcome Title block - Bento Style Banner */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 relative overflow-hidden flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xs">
        <div className="absolute top-0 left-0 w-2.5 h-full bg-violet-600" />
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1 px-3 bg-violet-50 border border-violet-100 text-violet-600 rounded-full text-xs font-extrabold">بوابة المشرفين الكلية</span>
            <span className="text-[10px] text-slate-400 font-mono">Node Administration Console v1.0</span>
          </div>
          <h2 className="text-xl font-black text-slate-800 mt-2">منصة إدارة خادم التشخيص والشبكات الطبية</h2>
          <p className="text-sm text-slate-500 mt-1">مرحباً بك: <b className="text-slate-800">{user.name}</b> • مدير النظام والشبكات الطبية الذكية.</p>
        </div>
        <button 
          onClick={handleRefresh}
          className="p-2.5 bg-slate-50 hover:bg-slate-100 text-slate-700 font-extrabold rounded-xl text-xs transition-colors flex items-center gap-1.5 cursor-pointer border border-slate-200"
        >
          <RefreshCcw className="w-3.5 h-3.5 text-slate-500" />
          <span>تنشيط الأنظمة</span>
        </button>
      </div>

      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-violet-600" />
            <h3 className="font-extrabold text-slate-800 text-sm">إدارة اعتماد الأطباء</h3>
          </div>
          <select
            value={doctorFilterStatus}
            onChange={(event) => setDoctorFilterStatus(event.target.value)}
            className="bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs"
            aria-label="تصفية الأطباء حسب حالة الاعتماد"
          >
            <option value="pending">بانتظار الاعتماد</option>
            <option value="approved">معتمدون</option>
            <option value="rejected">مرفوضون</option>
            <option value="suspended">معلّقون</option>
            <option value="all">كل الأطباء</option>
          </select>
        </div>
        {doctorAccountsError && (
          <p role="alert" className="text-xs text-rose-700 bg-rose-50 border border-rose-100 rounded-xl p-3">
            {doctorAccountsError}
          </p>
        )}
        <div className="overflow-x-auto">
          <table className="w-full text-right text-xs">
            <thead className="bg-slate-50 text-slate-500 border-b border-slate-100">
              <tr>
                <th className="p-3">الطبيب والتخصص</th>
                <th className="p-3">المؤهلات والشهادات</th>
                <th className="p-3">مستندات التحقق</th>
                <th className="p-3">الحالة</th>
                <th className="p-3">الإجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {doctorAccounts.map((doctor) => (
                <tr key={doctor.id} className="align-top hover:bg-slate-50/50">
                  <td className="p-3">
                    <b className="block text-slate-800">{doctor.name}</b>
                    <span className="block text-slate-500 mt-1">{doctor.email}</span>
                    <span className="block text-slate-500 mt-1">{doctor.specialtyLabel || doctor.specialty || "—"}</span>
                    {doctor.rejectionReason && <span className="block text-rose-600 mt-1">السبب: {doctor.rejectionReason}</span>}
                  </td>
                  <td className="p-3 text-slate-600">
                    <span className="block">{doctor.qualifications || doctor.latestVerification?.documents?.length ? doctor.qualifications || "مؤهلات مرفقة بطلب التحقق" : "—"}</span>
                    {doctor.certifications?.length ? <span className="block mt-1">{doctor.certifications.join("، ")}</span> : null}
                  </td>
                  <td className="p-3">
                    {doctor.latestVerification?.documents?.length ? (
                      <div className="flex flex-col gap-1">
                        {doctor.latestVerification.documents.map((document, index) => (
                          <a
                            key={`${doctor.id}-${index}`}
                            href={document.dataUrl}
                            download={document.name}
                            className="text-violet-700 underline"
                          >
                            {document.name}
                          </a>
                        ))}
                      </div>
                    ) : <span className="text-slate-400">لا توجد مستندات</span>}
                  </td>
                  <td className="p-3 font-bold">
                    {doctor.verificationStatus === "approved" ? "معتمد"
                      : doctor.verificationStatus === "rejected" ? "مرفوض"
                      : doctor.verificationStatus === "suspended" ? "معلّق"
                      : "بانتظار الاعتماد"}
                  </td>
                  <td className="p-3">
                    <div className="flex flex-wrap gap-1.5">
                      {(doctor.verificationStatus === "pending" || doctor.verificationStatus === "rejected") && (
                        <>
                          <button
                            type="button"
                            onClick={() => updateDoctorStatus(doctor, "approved").catch((error: Error) => setDoctorAccountsError(error.message))}
                            className="px-2.5 py-1.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700 font-bold inline-flex items-center gap-1"
                          >
                            <Check className="w-3 h-3" /> اعتماد
                          </button>
                          {doctor.verificationStatus === "pending" && (
                            <button
                              type="button"
                              onClick={() => updateDoctorStatus(doctor, "rejected").catch((error: Error) => setDoctorAccountsError(error.message))}
                              className="px-2.5 py-1.5 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 font-bold inline-flex items-center gap-1"
                            >
                              <Ban className="w-3 h-3" /> رفض
                            </button>
                          )}
                        </>
                      )}
                      {doctor.verificationStatus === "approved" && (
                        <button
                          type="button"
                          onClick={() => updateDoctorStatus(doctor, "suspended").catch((error: Error) => setDoctorAccountsError(error.message))}
                          className="px-2.5 py-1.5 rounded-lg bg-amber-50 border border-amber-200 text-amber-700 font-bold"
                        >
                          تعليق
                        </button>
                      )}
                      {doctor.verificationStatus === "suspended" && (
                        <button
                          type="button"
                          onClick={() => updateDoctorStatus(doctor, "approved").catch((error: Error) => setDoctorAccountsError(error.message))}
                          className="px-2.5 py-1.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700 font-bold inline-flex items-center gap-1"
                        >
                          <RotateCcw className="w-3 h-3" /> إعادة التفعيل
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
              {doctorAccounts.length === 0 && (
                <tr><td colSpan={5} className="p-8 text-center text-slate-400">لا توجد حسابات أطباء بهذه الحالة.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-violet-600" />
            <h3 className="font-extrabold text-slate-800 text-sm">طلبات التحقق من الأطباء</h3>
            <span className="px-2 py-0.5 rounded-full bg-violet-50 text-violet-600 border border-violet-100 text-[10px] font-bold">
              {verificationRequests.filter(request => request.status === "pending").length} معلّق
            </span>
          </div>
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              value={verificationSearch}
              onChange={(event) => { setVerificationSearch(event.target.value); setVerificationPage(1); }}
              placeholder="بحث بالاسم أو البريد أو الترخيص..."
              className="sm:w-72 bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs"
            />
            <select
              value={verificationStatus}
              onChange={(event) => { setVerificationStatus(event.target.value); setVerificationPage(1); }}
              className="bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs"
            >
              <option value="all">كل الحالات</option>
              <option value="pending">معلّق</option>
              <option value="under_review">قيد المراجعة</option>
              <option value="approved">معتمد</option>
              <option value="rejected">مرفوض</option>
              <option value="more_info">مطلوب معلومات إضافية</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-right text-xs">
            <thead className="bg-slate-50 text-slate-500 border-b border-slate-100">
              <tr>
                <th className="p-3">الطبيب</th>
                <th className="p-3">البريد</th>
                <th className="p-3">التخصص</th>
                <th className="p-3">رقم الترخيص</th>
                <th className="p-3">تاريخ الإرسال</th>
                <th className="p-3">الحالة</th>
                <th className="p-3">الإجراء</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {verificationRequests.map((request) => (
                <tr key={request.id} className="hover:bg-slate-50/50">
                  <td className="p-3 font-bold text-slate-800">{request.doctorName}</td>
                  <td className="p-3 text-slate-500">{request.email}</td>
                  <td className="p-3 text-slate-600">{request.specialtyLabel || request.specialty}</td>
                  <td className="p-3 font-mono text-slate-600">{request.licenseNumber}</td>
                  <td className="p-3 text-slate-500">{new Date(request.submittedAt).toLocaleDateString("ar-EG")}</td>
                  <td className="p-3">
                    <span className={`px-2 py-1 rounded-full border text-[10px] font-bold ${
                      request.status === "approved" ? "bg-emerald-50 text-emerald-700 border-emerald-100"
                        : request.status === "rejected" ? "bg-rose-50 text-rose-700 border-rose-100"
                        : request.status === "more_info" ? "bg-amber-50 text-amber-700 border-amber-100"
                        : "bg-blue-50 text-blue-700 border-blue-100"
                    }`}>
                      {request.status === "pending" ? "معلّق"
                        : request.status === "under_review" ? "قيد المراجعة"
                        : request.status === "approved" ? "معتمد"
                        : request.status === "rejected" ? "مرفوض"
                        : "مطلوب معلومات"}
                    </span>
                  </td>
                  <td className="p-3">
                    <button onClick={() => openVerification(request.id)} className="px-3 py-1.5 rounded-lg border border-violet-200 text-violet-700 bg-violet-50 text-[10px] font-bold">
                      عرض ومراجعة
                    </button>
                  </td>
                </tr>
              ))}
              {verificationRequests.length === 0 && (
                <tr><td colSpan={7} className="p-8 text-center text-slate-400">لا توجد طلبات تحقق مطابقة.</td></tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between text-[11px] text-slate-500">
          <span>الإجمالي: {verificationTotal}</span>
          <div className="flex gap-2">
            <button disabled={verificationPage <= 1} onClick={() => setVerificationPage(page => Math.max(1, page - 1))} className="px-3 py-1.5 border border-slate-200 rounded-lg disabled:opacity-40">السابق</button>
            <span className="px-2 py-1.5">صفحة {verificationPage}</span>
            <button disabled={verificationPage * 10 >= verificationTotal} onClick={() => setVerificationPage(page => page + 1)} className="px-3 py-1.5 border border-slate-200 rounded-lg disabled:opacity-40">التالي</button>
          </div>
        </div>
      </div>

      {/* METRIC SPECS GRID - Bento Grid Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        
        <div className="bg-white border border-slate-200/80 rounded-3xl p-5 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-slate-500 text-xs font-bold">حالة خادم التنبؤ</span>
            <span className="text-emerald-600 text-sm font-extrabold block mt-1.5 flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
              متصل وطبيعي (94ms)
            </span>
          </div>
          <div className="p-3 bg-emerald-50 text-emerald-600 rounded-2xl border border-emerald-100/40">
            <Radio className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white border border-slate-200/80 rounded-3xl p-5 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-slate-500 text-xs font-bold">محرك الذكاء الاصطناعي</span>
            <span className="text-teal-600 text-xs font-extrabold block mt-2">Gemini 3.5 Flash Model</span>
          </div>
          <div className="p-3 bg-teal-50 text-teal-600 rounded-2xl border border-teal-100/40">
            <Cpu className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white border border-slate-200/80 rounded-3xl p-5 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-slate-500 text-xs font-bold">إجمالي الحسابات المسجلة</span>
            <strong className="text-lg font-black font-mono text-slate-800 block mt-1">{usersList.length} مستخدمين</strong>
          </div>
          <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl border border-blue-100/40">
            <Users className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white border border-slate-200/80 rounded-3xl p-5 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-slate-500 text-xs font-bold">المدخلات الطبية السحابة</span>
            <strong className="text-lg font-black font-mono text-slate-800 block mt-1">{scansCount} لقطات أشعة</strong>
          </div>
          <div className="p-3 bg-violet-50 text-violet-600 rounded-2xl border border-violet-100/40">
            <HardDrive className="w-6 h-6" />
          </div>
        </div>

        {selectedVerification && (
          <div className="fixed inset-0 z-[80] bg-slate-950/40 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setSelectedVerification(null)}>
            <div className="bg-white w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl border border-slate-200 shadow-2xl p-6 space-y-4" onClick={(event) => event.stopPropagation()}>
              <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-3">
                <div>
                  <h3 className="font-extrabold text-slate-800">مراجعة طلب التحقق</h3>
                  <p className="text-xs text-slate-500 mt-1">{selectedVerification.doctorName} • {selectedVerification.email}</p>
                </div>
                <button onClick={() => setSelectedVerification(null)} className="px-3 py-1.5 rounded-lg border border-slate-200 text-slate-500 text-xs">إغلاق</button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                <div className="bg-slate-50 border border-slate-100 rounded-xl p-3"><b>التخصص:</b> {selectedVerification.specialtyLabel || selectedVerification.specialty}</div>
                <div className="bg-slate-50 border border-slate-100 rounded-xl p-3"><b>رقم الترخيص:</b> {selectedVerification.licenseNumber}</div>
                <div className="bg-slate-50 border border-slate-100 rounded-xl p-3"><b>سنوات الخبرة:</b> {selectedVerification.yearsOfExperience}</div>
                <div className="bg-slate-50 border border-slate-100 rounded-xl p-3"><b>تاريخ الإرسال:</b> {new Date(selectedVerification.submittedAt).toLocaleString("ar-EG")}</div>
                <div className="md:col-span-2 bg-slate-50 border border-slate-100 rounded-xl p-3"><b>البيانات المهنية:</b><p className="mt-1 leading-relaxed">{selectedVerification.professionalInfo}</p></div>
              </div>

              <div>
                <h4 className="text-xs font-extrabold text-slate-700 mb-2">المستندات المرفوعة</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {selectedVerification.documents.map((document, index) => (
                    <a key={index} href={document.dataUrl} download={document.name} className="border border-slate-200 rounded-xl p-3 text-xs text-violet-700 bg-violet-50/40">
                      📄 {document.name}
                    </a>
                  ))}
                </div>
              </div>

              {selectedVerification.decisions?.length > 0 && (
                <div>
                  <h4 className="text-xs font-extrabold text-slate-700 mb-2">سجل القرارات</h4>
                  <div className="space-y-1.5">
                    {selectedVerification.decisions.map((decision, index) => (
                      <div key={index} className="text-[10px] bg-slate-50 border border-slate-100 rounded-lg p-2">
                        <b>{decision.action}</b> — {decision.adminName || "النظام"} — {new Date(decision.createdAt).toLocaleString("ar-EG")}
                        {decision.reason && <span className="block text-rose-600 mt-1">السبب: {decision.reason}</span>}
                        {decision.note && <span className="block text-slate-500 mt-1">{decision.note}</span>}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1.5">ملاحظة للمريض (اختياري)</label>
                  <textarea value={reviewNote} onChange={(event) => setReviewNote(event.target.value)} className="w-full min-h-20 border border-slate-200 rounded-xl px-3 py-2 text-xs" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1.5">سبب الرفض *</label>
                  <textarea value={rejectionReason} onChange={(event) => setRejectionReason(event.target.value)} className="w-full min-h-20 border border-slate-200 rounded-xl px-3 py-2 text-xs" />
                </div>
              </div>

              <div className="flex flex-wrap justify-end gap-2 border-t border-slate-100 pt-3">
                <button onClick={() => submitVerificationDecision("more_info").catch(console.error)} className="px-4 py-2 rounded-xl border border-amber-200 bg-amber-50 text-amber-700 text-xs font-bold">طلب معلومات إضافية</button>
                <button onClick={() => submitVerificationDecision("rejected").catch(console.error)} className="px-4 py-2 rounded-xl border border-rose-200 bg-rose-50 text-rose-700 text-xs font-bold">رفض الطلب</button>
                <button onClick={() => submitVerificationDecision("approved").catch(console.error)} className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold">اعتماد الدكتور</button>
              </div>
            </div>
          </div>
        )}

      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* USERS ACCOUNT LIST PANEL */}
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-3xl p-6 shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 border-b border-slate-100 pb-3">
            <h3 className="font-extrabold text-slate-800 text-sm">سجل إدارة الحسابات والامتيازات الطبية</h3>
            
            {/* Search inputs */}
            <div className="relative w-full sm:w-64">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="البحث باسم أو بريد المريض..."
                className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 pr-8 pl-3 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-500/20 text-right"
              />
              <Search className="absolute right-2.5 top-3 w-3.5 h-3.5 text-slate-400" />
            </div>
          </div>

          <div className="overflow-x-auto">
            {loading ? (
              <p className="text-slate-400 text-xs py-8 text-center">جاري استجلاء الحسابات من الخادم...</p>
            ) : filteredUsers.length === 0 ? (
              <p className="text-slate-400 text-xs py-8 text-center">لا توجد حسابات متطابقة مع شروط البحث المكتوبة.</p>
            ) : (
              <table className="w-full text-right text-xs">
                <thead className="bg-slate-50 text-slate-500 text-[10px] uppercase font-bold border-b border-slate-100">
                  <tr>
                    <th className="p-3.5 rounded-r-2xl">الاسم</th>
                    <th className="p-3.5">البريد الإلكتروني</th>
                    <th className="p-3.5">صلاحية الحساب</th>
                    <th className="p-3.5 rounded-l-2xl">التفاصيل الفنية</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredUsers.map((u) => (
                    <tr key={u.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="p-3.5 font-extrabold text-slate-800 flex items-center gap-2">
                        <img src={u.avatarUrl || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=60"} className="w-6 h-6 rounded-full border border-slate-200" alt="" />
                        <span>{u.name}</span>
                      </td>
                      <td className="p-3.5 text-slate-500 font-mono text-xs">{u.email}</td>
                      <td className="p-3.5">
                        <span className={`inline-block px-3 py-0.5 rounded-full text-[10px] font-bold ${
                          u.role === UserRole.DOCTOR
                            ? "bg-teal-50 text-teal-600 border border-teal-100"
                            : u.role === UserRole.ADMIN
                            ? "bg-violet-50 text-violet-600 border border-violet-100"
                            : "bg-blue-50 text-blue-600 border border-blue-100"
                        }`}>
                          {u.role === UserRole.DOCTOR ? "دكتور أخصائي" : u.role === UserRole.ADMIN ? "مشرف نظام" : "مريض مراجع"}
                        </span>
                      </td>
                      <td className="p-3.5 text-slate-500 font-mono text-[10px]">
                        {u.specialty ? `تخصص: ${u.specialty}` : u.age ? `${u.age} عاماً / ${u.gender}` : "متاح بالكامل"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>

        {/* SYSTEM AUDIT TELEMETRY LOGS */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs space-y-4">
          <h3 className="font-extrabold text-slate-800 text-sm border-b border-slate-100 pb-2.5 flex items-center gap-1.5">
            <Terminal className="w-4.5 h-4.5 text-violet-600" />
            <span>سجل المعاملات والاتصال الفوري (Audit Logs)</span>
          </h3>

          <div className="font-mono text-[10px] bg-slate-50 p-4 border border-slate-200 rounded-2xl h-72 overflow-y-auto space-y-2 text-slate-600 select-none">
            {logsError ? (
              <p className="text-rose-600">{logsError}</p>
            ) : logs.length === 0 ? (
              <p className="text-slate-400">لا توجد أحداث تدقيق مسجلة.</p>
            ) : logs.map((log) => (
              <div key={log.id} className="flex items-start gap-1.5 border-b border-slate-100 pb-1.5 leading-relaxed">
                <span className="text-violet-600 font-extrabold">
                  [{new Date(log.createdAt).toLocaleString()}]
                </span>
                <span className="font-bold shrink-0 text-amber-600">[{log.action}]</span>
                <span className="text-slate-650">
                  {log.actorName} ({log.actorRole}) — {log.entity} {log.entityId}
                </span>
              </div>
            ))}
          </div>

          <div className="p-3.5 bg-violet-50 border border-violet-100 rounded-2xl text-[10px] text-violet-600 leading-normal font-medium">
            يعرض السجل الأحداث المسجلة فعلياً من واجهات النظام، بحد أقصى 100 حدث.
          </div>
        </div>

      </div>

    </div>
  );
}
````

## File: graduation-project-main/src/components/apply-fix.ps1
````powershell
# Run this from the project root: C:\graduation-project-main\graduation-project-main
$patientViewContent = @'
import React, { useState, useEffect, useRef } from "react";
import { User, MedicalScan, ScanType, ScanStatus, Severity, DiagnosticResult } from "../types";
import {
  Camera,
  FileText,
  Activity,
  Sparkles,
  Trash2,
  Printer,
  User as UserIcon,
  Bot,
  X,
  History as HistoryIcon,
  ScanLine,
  Image as ImageIcon,
  FileIcon,
  Send,
  Pencil,
  Check,
  Download,
  Maximize2,
  Minimize2
} from "lucide-react";
import MedicalChatbot from "./MedicalChatbotPanel";

/* ------------------------------------------------------------------ */
/*  Types local to this view (safe additions — wire into ../types     */
/*  when convenient: User.avatarUrl?: string)                         */
/* ------------------------------------------------------------------ */
type TabKey = "scan" | "profile" | "history";

interface PatientViewProps {
  user: User;
}

export default function PatientView({ user }: PatientViewProps) {
  /* ---------------- core scan / diagnostic state (unchanged logic) --------------- */
  const [activeScan, setActiveScan] = useState<MedicalScan | null>(null);
  const [scanType, setScanType] = useState<ScanType>(ScanType.XRAY);
  const [scansList, setScansList] = useState<MedicalScan[]>([]);
  const [customFileBase64, setCustomFileBase64] = useState<string | null>(null);
  const [scanning, setScanning] = useState(false);
  const [scanStatusMsg, setScanStatusMsg] = useState("");
  const [uploadError, setUploadError] = useState<string | null>(null);

  /* ---------------- profile state --------------- */
  const [avatarUrl, setAvatarUrl] = useState<string | undefined>(user.avatarUrl);
  const [editablePatient, setEditablePatient] = useState<User>(user);
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const patientNameRef = useRef<HTMLInputElement>(null);
  const patientAgeRef = useRef<HTMLInputElement>(null);
  const patientGenderRef = useRef<HTMLInputElement>(null);
  const patientPhoneRef = useRef<HTMLInputElement>(null);
  const avatarInputRef = useRef<HTMLInputElement>(null);

  /* ---------------- history / uploaded files (separate from analyzed scans) --------------- */
  const [patientFiles, setPatientFiles] = useState<MedicalScan[]>([]);

  /* ---------------- navigation --------------- */
  const [activeTab, setActiveTab] = useState<TabKey>(avatarUrl ? "scan" : "profile");

  /* ---------------- floating chatbot launcher --------------- */
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isChatMaximized, setIsChatMaximized] = useState(false);
  const [chatbotConfirmedIds, setChatbotConfirmedIds] = useState<Set<string>>(new Set());

  /* ------------------------------------------------------------------ */
  /*  data fetching                                                      */
  /* ------------------------------------------------------------------ */
  const fetchMyScans = () => {
    fetch(`/api/scans?patientId=${user.id}`)
      .then((res) => res.json())
      .then((data) => {
        setScansList(data);
        setPatientFiles(data);
        if (data.length > 0 && !activeScan) {
          setActiveScan(data[0]);
        }
      })
      .catch((err) => console.error("Error fetching scans:", err));
  };

  useEffect(() => {
    fetchMyScans();
  }, [user.id]);

  /* ------------------------------------------------------------------ */
  /*  file handlers                                                      */
  /* ------------------------------------------------------------------ */
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadError(null);
    const reader = new FileReader();
    reader.onloadend = () => setCustomFileBase64(reader.result as string);
    reader.onerror = () => setUploadError("فشل في قراءة وتجهيز الملف المختار من جهازك.");
    reader.readAsDataURL(file);
  };

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      const dataUrl = reader.result as string;
      setAvatarUrl(dataUrl);
      fetch(`/api/patients/${user.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ avatarUrl: dataUrl })
      }).catch((err) => console.error("فشل حفظ الصورة الشخصية:", err));
    };
    reader.readAsDataURL(file);
  };

  const saveProfile = () => {
    const updated = {
      name: patientNameRef.current?.value || user.name,
      age: Number(patientAgeRef.current?.value) || user.age,
      gender: patientGenderRef.current?.value || user.gender,
      phone: patientPhoneRef.current?.value || user.phone
    };
    setEditablePatient({ ...editablePatient, ...updated });
    setIsEditingProfile(false);
    fetch(`/api/patients/${user.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updated)
    }).catch((err) => console.error("فشل حفظ بيانات المريض:", err));
  };

  const removePatientFile = (scanId: string) => {
    setPatientFiles((prev) => prev.filter((scan: MedicalScan) => scan.id !== scanId));
    setScansList((prev) => prev.filter((scan: MedicalScan) => scan.id !== scanId));
  };

  const addRawFileToHistory = () => {
    if (!customFileBase64) return;
    const newScan: MedicalScan = {
      id: `file-${Date.now()}`,
      patientId: user.id,
      patientName: editablePatient.name,
      patientAge: editablePatient.age,
      patientGender: editablePatient.gender,
      scanType: scanType,
      uploadedAt: new Date().toISOString(),
      imageUrl: customFileBase64,
      status: ScanStatus.COMPLETED,
      result: undefined
    };
    setPatientFiles((prev) => [newScan, ...prev]);
    setScansList((prev) => [newScan, ...prev]);
    setCustomFileBase64(null);
  };

  const handlePrint = () => window.print();

  const isPdf = (url?: string) => !!url && url.startsWith("data:application/pdf");

  /* ------------------------------------------------------------------ */
  /*  run AI analysis                                                    */
  /* ------------------------------------------------------------------ */
  const runAnalysis = async (targetImage: string, overrideScanType?: ScanType) => {
    if (!targetImage) {
      setUploadError("يرجى اختيار أشعة أو تحليل طبي أولاً.");
      return;
    }
    setActiveTab("scan");
    setScanning(true);
    setUploadError(null);

    const messages = [
      "جاري تحميل الأنسجة وتصحيح زوايا الصورة...",
      "جاري تحليل الكثافة الكيميائية الحيوية بالأشعة...",
      "الاتصال بخادم المعالجة العصبية للنموذج الذكي...",
      "جاري صياغة التشخيص النهائي ومطابقة التوصيات السلوكية..."
    ];
    let msgIndex = 0;
    setScanStatusMsg(messages[0]);
    const interval = setInterval(() => {
      msgIndex++;
      if (msgIndex < messages.length) setScanStatusMsg(messages[msgIndex]);
    }, 900);

    try {
      const response = await fetch("/api/diagnose", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          patientId: user.id,
          patientName: user.name,
          patientAge: user.age,
          patientGender: user.gender,
          scanType: overrideScanType || scanType,
          imageUrl: targetImage
        })
      });
      if (!response.ok) {
        const errJson = await response.json();
        throw new Error(errJson.error || "فشل النظام في تشخيص صورتك بالذكاء الاصطناعي.");
      }
      const newScan = await response.json();
      setScansList((prev) => [newScan, ...prev]);
      setActiveScan(newScan);
      setCustomFileBase64(null);
    } catch (err: any) {
      setUploadError(err.message || "حدث خطأ غير متوقع أثناء معالجة الصورة.");
    } finally {
      clearInterval(interval);
      setScanning(false);
    }
  };

  const handleRunAnalysis = () => runAnalysis(customFileBase64 || "");

  const handleChatUploadFile = (file: File, kind: "image" | "document") => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const dataUrl = reader.result as string;
      runAnalysis(dataUrl);
    };
    reader.readAsDataURL(file);
  };

  /* ------------------------------------------------------------------ */
  /*  shared chatbot report handler — this is the single source of      */
  /*  truth for a corrected / confirmed diagnosis                       */
  /* ------------------------------------------------------------------ */
  const handleChatbotReport = (report: any, kind: string) => {
    const severity = Object.values(Severity).includes(report.severity as Severity)
      ? (report.severity as Severity)
      : Severity.NORMAL;

    const rawConfidence = Number(report.confidence);
    const confidence = !isNaN(rawConfidence) ? (rawConfidence <= 1 ? Math.round(rawConfidence * 100) : Math.round(rawConfidence)) : 55;

    const nextResult: DiagnosticResult = {
      diagnosis: report.diagnosis || "تشخيص مساعد غير محدد",
      confidence,
      normalConfidence: Math.max(0, Math.min(100, 100 - confidence)),
      reportArabic: [report.diagnosis, ...(report.findings ?? [])].filter(Boolean).join(". "),
      findings: report.findings ?? [],
      recommendedSpecialty: report.recommendedSpecialty || "أخصائي عام",
      severity,
      recommendations: report.recommendations ?? []
    };

    const updatedScan: MedicalScan = activeScan
      ? { ...activeScan, result: nextResult }
      : {
          id: `scan-${Date.now()}`,
          patientId: user.id,
          patientName: user.name,
          patientAge: user.age,
          patientGender: user.gender,
          doctorName: "دكتورك الشخصي",
          scanType: kind === "xray" ? ScanType.XRAY : ScanType.XRAY,
          uploadedAt: new Date().toISOString(),
          imageUrl: "",
          status: ScanStatus.COMPLETED,
          result: nextResult
        };

    setActiveScan(updatedScan);
    setChatbotConfirmedIds((prev) => new Set(prev).add(updatedScan.id));
    setScansList((prev) => {
      const idx = prev.findIndex((s) => s.id === updatedScan.id);
      if (idx !== -1) {
        const updated = [...prev];
        updated[idx] = updatedScan;
        return updated;
      }
      return [updatedScan, ...prev];
    });
    setActiveTab("scan");
  };

  /* ------------------------------------------------------------------ */
  /*  UI                                                                 */
  /* ------------------------------------------------------------------ */
  return (
    <div className="min-h-screen bg-[#F5F8FA] text-right font-sans" dir="rtl">
      <div className="max-w-[1400px] mx-auto p-6 flex flex-col lg:flex-row gap-6">
        {/* ============================= SIDEBAR ============================= */}
        <aside className="lg:w-72 shrink-0 space-y-4">
          {/* brand header */}
          <div className="bg-[#0F2A43] text-white rounded-3xl p-5 relative overflow-hidden shadow-sm">
            <div className="absolute -left-6 -top-6 w-24 h-24 rounded-full bg-[#0FA3A3]/20" />
            <div className="relative flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-2xl bg-[#0FA3A3]/20 border border-[#0FA3A3]/40 flex items-center justify-center">
                <Activity className="w-5 h-5 text-[#5FE1D8]" />
              </div>
              <div>
                <h1 className="font-black text-sm leading-tight">مركز التنبؤ الطبي المتكامل</h1>
                <p className="text-[10px] text-white/60 mt-0.5">منصتك الرقمية للتشخيص والمتابعة</p>
              </div>
            </div>
            <div className="relative grid grid-cols-2 gap-2 mt-4">
              <div className="bg-white/10 rounded-2xl p-2.5 text-center">
                <span className="text-[10px] text-white/60 block font-bold">فحوصاتك</span>
                <span className="text-lg font-extrabold font-mono text-[#5FE1D8]">{scansList.length}</span>
              </div>
              <div className="bg-white/10 rounded-2xl p-2.5 text-center">
                <span className="text-[10px] text-white/60 block font-bold">تقارير منتهية</span>
                <span className="text-lg font-extrabold font-mono text-emerald-300">
                  {scansList.filter((s) => s.status === ScanStatus.COMPLETED).length}
                </span>
              </div>
            </div>
          </div>

          {/* nav */}
          <nav className="bg-white border border-slate-200 rounded-3xl p-2.5 space-y-1.5 shadow-xs">
            <SidebarButton
              icon={<ScanLine className="w-4 h-4" />}
              label="فحص جديد"
              active={activeTab === "scan"}
              onClick={() => setActiveTab("scan")}
            />
            <SidebarButton
              icon={<UserIcon className="w-4 h-4" />}
              label="الملف الشخصي"
              active={activeTab === "profile"}
              onClick={() => setActiveTab("profile")}
              badge={!avatarUrl ? "أكمل ملفك" : undefined}
            />
            <SidebarButton
              icon={<HistoryIcon className="w-4 h-4" />}
              label="السجل الطبي"
              active={activeTab === "history"}
              onClick={() => setActiveTab("history")}
              badge={patientFiles.length ? String(patientFiles.length) : undefined}
            />
          </nav>

          {/* patient mini card */}
          <button
            onClick={() => setActiveTab("profile")}
            className="w-full bg-white border border-slate-200 rounded-3xl p-4 flex items-center gap-3 text-right shadow-xs hover:border-[#0FA3A3]/40 transition"
          >
            <div className="w-12 h-12 rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 flex items-center justify-center shrink-0">
              {avatarUrl ? (
                <img src={avatarUrl} className="w-full h-full object-cover" alt="صورة المريض" />
              ) : (
                <UserIcon className="w-5 h-5 text-slate-400" />
              )}
            </div>
            <div className="min-w-0">
              <p className="text-xs font-extrabold text-slate-800 truncate">{editablePatient.name || user.name}</p>
              <p className="text-[10px] text-slate-400">{editablePatient.age || "—"} عاماً</p>
            </div>
          </button>
        </aside>

        {/* ============================= MAIN ============================= */}
        <main className="flex-1 min-w-0 space-y-6">
          {activeTab === "profile" && (
            <ProfileTab
              avatarUrl={avatarUrl}
              avatarInputRef={avatarInputRef}
              onAvatarChange={handleAvatarChange}
              editablePatient={editablePatient}
              isEditing={isEditingProfile}
              setIsEditing={setIsEditingProfile}
              onSave={saveProfile}
              patientNameRef={patientNameRef}
              patientAgeRef={patientAgeRef}
              patientGenderRef={patientGenderRef}
              patientPhoneRef={patientPhoneRef}
              scansCount={scansList.length}
              filesCount={patientFiles.length}
            />
          )}

          {activeTab === "history" && (
            <HistoryTab
              files={patientFiles}
              onOpen={(scan: MedicalScan) => {
                setActiveScan(scan);
                setActiveTab("scan");
              }}
              onRemove={removePatientFile}
              isPdf={isPdf}
            />
          )}

          {activeTab === "scan" && (
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
              <div className="xl:col-span-1 space-y-6">
                <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-xs space-y-4">
                  <label className="flex flex-col items-center justify-center border-2 border-dashed border-slate-200 hover:border-[#0FA3A3]/50 bg-slate-50/40 p-4 rounded-xl cursor-pointer transition-colors group">
                    <div className="flex justify-center items-center p-4 w-full">
                      <span className="text-base font-extrabold text-[#0F8F8F] bg-[#0FA3A3]/10 px-6 py-3 rounded-xl border border-[#0FA3A3]/30 text-center block">
                        رفع صورة أشعة طبية أو تحليل طبي
                      </span>
                    </div>
                    <span className="text-[9px] text-slate-400 mt-1">يدعم PNG, JPG, JPEG, PDF</span>
                    <input type="file" accept="image/*,application/pdf" onChange={handleFileChange} className="hidden" />
                  </label>
                  {customFileBase64 && (
                    <div className="mt-2 text-xs bg-emerald-50 text-emerald-600 p-2.5 border border-emerald-100 rounded-xl flex items-center justify-between">
                      <span className="font-medium">تم رفع وتشفير الملف الخاص بك</span>
                      <span className="font-extrabold">✓ جاهز للتحليل</span>
                    </div>
                  )}
                  {uploadError && (
                    <p className="text-xs text-rose-600 bg-rose-50 border border-rose-100 p-2.5 rounded-xl leading-relaxed">
                      ⚠️ {uploadError}
                    </p>
                  )}
                  <button
                    onClick={handleRunAnalysis}
                    disabled={scanning}
                    className="w-full mt-2 py-3.5 bg-gradient-to-r from-[#0FA3A3] to-[#0F2A43] font-extrabold text-white text-xs rounded-xl shadow-md flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-40 transition-transform hover:-translate-y-0.5"
                  >
                    <Activity className={`w-4 h-4 ${scanning ? "animate-spin" : ""}`} />
                    <span>{scanning ? "جاري تشخيص الأشعة..." : "تحليل الأشعة بالذكاء الاصطناعي"}</span>
                  </button>
                  <button
                    onClick={addRawFileToHistory}
                    className="w-full py-2.5 bg-white border border-slate-200 font-bold text-slate-600 text-[11px] rounded-xl hover:bg-slate-50 transition"
                  >
                    حفظ الملف في السجل بدون تحليل
                  </button>
                </div>
              </div>

              <div className="xl:col-span-2 space-y-6">
                {scanning ? (
                  <ScanningPanel image={customFileBase64 || undefined} message={scanStatusMsg} />
                ) : activeScan ? (
                  <ReportPanel
                    scan={activeScan}
                    isChatbotConfirmed={chatbotConfirmedIds.has(activeScan.id)}
                    onPrint={handlePrint}
                    onAskDoctor={() => setIsChatOpen(true)}
                  />
                ) : (
                  <EmptyScanPanel />
                )}
              </div>
            </div>
          )}
        </main>
      </div>

      {/* ============================= FLOATING CHATBOT LAUNCHER ============================= */}
      <button
        onClick={() => setIsChatOpen(true)}
        className="fixed bottom-6 left-6 z-40 w-16 h-16 rounded-full bg-[#0F2A43] shadow-lg shadow-[#0F2A43]/30 flex items-center justify-center group"
        aria-label="فتح دكتورك الشخصي"
      >
        <span className="absolute inset-0 rounded-full bg-[#0FA3A3]/40 animate-ping" />
        <span className="relative w-full h-full rounded-full bg-gradient-to-br from-[#0FA3A3] to-[#0F2A43] flex items-center justify-center border-2 border-white/20">
          <Bot className="w-7 h-7 text-white" />
        </span>
      </button>

      {isChatOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:justify-start bg-black/30 p-0 sm:p-6">
          <div
            className={`bg-white shadow-2xl overflow-hidden relative transition-all duration-200 ${
              isChatMaximized
                ? "w-full h-full sm:w-[95vw] sm:h-[92vh] rounded-none sm:rounded-3xl"
                : "w-full sm:w-[420px] h-[85vh] sm:h-[640px] sm:rounded-3xl rounded-t-3xl"
            }`}
          >
            <div className="absolute top-3 left-3 z-10 flex items-center gap-2">
              <button
                onClick={() => setIsChatMaximized((prev) => !prev)}
                className="w-8 h-8 rounded-full bg-white/90 border border-slate-200 text-slate-500 hover:text-slate-800 flex items-center justify-center shadow-sm"
                aria-label={isChatMaximized ? "تصغير" : "تكبير"}
              >
                {isChatMaximized ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
              </button>
              <button
                onClick={() => setIsChatOpen(false)}
                className="w-8 h-8 rounded-full bg-white/90 border border-slate-200 text-slate-500 hover:text-slate-800 flex items-center justify-center shadow-sm"
                aria-label="إغلاق"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="h-full">
              <MedicalChatbot
                activeScanResult={activeScan?.result}
                onReport={handleChatbotReport}
                onUploadFile={handleChatUploadFile}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ==================================================================== */
/*  Sub-components                                                       */
/* ==================================================================== */

function SidebarButton({
  icon,
  label,
  active,
  onClick,
  badge
}: {
  icon: React.ReactNode;
  label: string;
  active: boolean;
  onClick: () => void;
  badge?: string;
}) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center justify-between gap-2 px-3.5 py-3 rounded-2xl text-xs font-extrabold transition-colors ${
        active ? "bg-[#0FA3A3]/10 text-[#0F8F8F]" : "text-slate-600 hover:bg-slate-50"
      }`}
    >
      <span className="flex items-center gap-2">
        {icon}
        {label}
      </span>
      {badge && (
        <span className="text-[9px] px-2 py-0.5 rounded-full bg-[#0F2A43] text-white font-mono">{badge}</span>
      )}
    </button>
  );
}

function ProfileTab({
  avatarUrl,
  avatarInputRef,
  onAvatarChange,
  editablePatient,
  isEditing,
  setIsEditing,
  onSave,
  patientNameRef,
  patientAgeRef,
  patientGenderRef,
  patientPhoneRef,
  scansCount,
  filesCount
}: any) {
  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs">
        <div className="flex flex-col sm:flex-row items-center gap-5">
          <div className="relative shrink-0">
            <div className="w-24 h-24 rounded-3xl overflow-hidden border-2 border-slate-200 bg-slate-100 flex items-center justify-center">
              {avatarUrl ? (
                <img src={avatarUrl} className="w-full h-full object-cover" alt="صورة المريض" />
              ) : (
                <Camera className="w-8 h-8 text-slate-300" />
              )}
            </div>
            <button
              onClick={() => avatarInputRef.current?.click()}
              className="absolute -bottom-1.5 -left-1.5 w-8 h-8 rounded-full bg-[#0FA3A3] text-white flex items-center justify-center shadow-md hover:bg-[#0F8F8F]"
            >
              <Pencil className="w-3.5 h-3.5" />
            </button>
            <input ref={avatarInputRef} type="file" accept="image/*" onChange={onAvatarChange} className="hidden" />
          </div>

          <div className="flex-1 text-center sm:text-right w-full">
            <h2 className="text-lg font-black text-slate-800">{editablePatient.name}</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              {editablePatient.age || "—"} عاماً • {editablePatient.gender || "غير محدد"}
            </p>
            {!avatarUrl && (
              <p className="text-[11px] text-[#0F8F8F] bg-[#0FA3A3]/10 border border-[#0FA3A3]/30 rounded-xl px-3 py-2 mt-3 inline-block">
                أضف صورتك الشخصية لإكمال ملفك الطبي 👆
              </p>
            )}
          </div>

          <div className="flex sm:flex-col gap-2 shrink-0">
            <div className="bg-slate-50 border border-slate-200 rounded-2xl px-4 py-2 text-center">
              <span className="text-[10px] text-slate-500 block font-bold">فحوصات</span>
              <span className="font-mono font-extrabold text-slate-800">{scansCount}</span>
            </div>
            <div className="bg-slate-50 border border-slate-200 rounded-2xl px-4 py-2 text-center">
              <span className="text-[10px] text-slate-500 block font-bold">ملفات</span>
              <span className="font-mono font-extrabold text-slate-800">{filesCount}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-extrabold text-slate-800 text-sm">البيانات الشخصية</h3>
          {isEditing ? (
            <button
              onClick={onSave}
              className="inline-flex items-center gap-1.5 text-xs font-extrabold text-white bg-emerald-600 hover:bg-emerald-700 px-4 py-2 rounded-xl"
            >
              <Check className="w-3.5 h-3.5" /> حفظ
            </button>
          ) : (
            <button
              onClick={() => setIsEditing(true)}
              className="inline-flex items-center gap-1.5 text-xs font-extrabold text-slate-600 bg-slate-100 hover:bg-slate-200 px-4 py-2 rounded-xl"
            >
              <Pencil className="w-3.5 h-3.5" /> تعديل
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Field label="الاسم" defaultValue={editablePatient.name} inputRef={patientNameRef} disabled={!isEditing} />
          <Field
            label="العمر"
            defaultValue={editablePatient.age?.toString() || ""}
            inputRef={patientAgeRef}
            disabled={!isEditing}
            type="number"
          />
          <Field label="الجنس" defaultValue={editablePatient.gender || ""} inputRef={patientGenderRef} disabled={!isEditing} />
          <Field label="الهاتف" defaultValue={editablePatient.phone || ""} inputRef={patientPhoneRef} disabled={!isEditing} />
        </div>
      </div>
    </div>
  );
}

function Field({ label, defaultValue, inputRef, disabled, type = "text" }: any) {
  return (
    <label className="space-y-1.5 text-xs text-slate-500 font-bold block">
      {label}
      <input
        ref={inputRef}
        defaultValue={defaultValue}
        type={type}
        disabled={disabled}
        className={`w-full rounded-2xl border px-4 py-3 text-sm ${
          disabled ? "border-slate-100 bg-slate-50 text-slate-500" : "border-slate-200 bg-white text-slate-800"
        }`}
      />
    </label>
  );
}

function HistoryTab({ files, onOpen, onRemove, isPdf }: any) {
  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs">
      <h3 className="font-extrabold text-slate-800 text-sm mb-4 flex items-center gap-1.5">
        <HistoryIcon className="w-4 h-4 text-slate-400" />
        السجل الطبي الكامل ({files.length})
      </h3>

      {files.length === 0 ? (
        <p className="text-xs text-slate-400 text-center py-10">لا توجد فحوصات أو ملفات مسجلة بعد.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {files.map((scan: MedicalScan) => (
            <div key={scan.id} className="border border-slate-200 rounded-2xl overflow-hidden group">
              <button onClick={() => onOpen(scan)} className="w-full text-right block">
                <div className="h-32 bg-slate-100 relative overflow-hidden">
                  {isPdf(scan.imageUrl) ? (
                    <div className="w-full h-full flex items-center justify-center bg-slate-50">
                      <FileIcon className="w-8 h-8 text-slate-400" />
                    </div>
                  ) : (
                    <img src={scan.imageUrl} className="w-full h-full object-cover" alt="" referrerPolicy="no-referrer" />
                  )}
                  <span className="absolute top-2 right-2 bg-white/95 px-2 py-0.5 rounded-lg text-[9px] font-extrabold text-[#0F8F8F] flex items-center gap-1">
                    {isPdf(scan.imageUrl) ? <FileIcon className="w-3 h-3" /> : <ImageIcon className="w-3 h-3" />}
                    {scan.scanType}
                  </span>
                </div>
                <div className="p-3">
                  <p className="text-xs font-extrabold text-slate-800 truncate">
                    {scan.result?.diagnosis || "ملف غير محلل"}
                  </p>
                  <p className="text-[10px] text-slate-400 mt-1">
                    {new Date(scan.uploadedAt).toLocaleDateString("ar-EG", { month: "short", day: "numeric" })}
                  </p>
                </div>
              </button>
              <div className="flex border-t border-slate-100">
                <button
                  onClick={() => onOpen(scan)}
                  className="flex-1 py-2 text-[10px] font-bold text-slate-600 hover:bg-slate-50 flex items-center justify-center gap-1"
                >
                  <Download className="w-3 h-3" /> عرض / تنزيل
                </button>
                <button
                  onClick={() => onRemove(scan.id)}
                  className="flex-1 py-2 text-[10px] font-bold text-rose-600 hover:bg-rose-50 flex items-center justify-center gap-1 border-r border-slate-100"
                >
                  <Trash2 className="w-3 h-3" /> حذف
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function ScanningPanel({ image, message }: { image?: string; message: string }) {
  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-8 text-center min-h-[480px] flex flex-col justify-center items-center space-y-6 shadow-xs relative overflow-hidden">
      <div className="w-80 h-80 bg-slate-100 rounded-2xl relative overflow-hidden border border-slate-250 shadow-xs">
        <img src={image} className="w-full h-full object-cover opacity-85 grayscale" alt="Scanning Target" referrerPolicy="no-referrer" />
        <div
          className="absolute left-0 w-full h-[3.5px] bg-[#0FA3A3] shadow-[0_0_12px_#0FA3A3] animate-bounce top-0"
          style={{ animationDuration: "2s" }}
        />
        <div className="absolute inset-0 bg-transparent bg-[radial-gradient(ellipse_at_center,rgba(15,163,163,0.1),transparent)]" />
      </div>
      <div className="space-y-2 max-w-md">
        <div className="inline-flex items-center gap-1.5 text-[#0F8F8F] animate-pulse text-xs uppercase font-mono tracking-widest font-extrabold">
          <Activity className="w-4 h-4 animate-spin" />
          <span>Clinical Prediction AI Engine</span>
        </div>
        <h4 className="text-slate-800 font-extrabold text-base">جاري الفحص بواسطة الذكاء الاصطناعي</h4>
        <p className="text-xs text-slate-600 min-h-8 px-4 leading-relaxed font-bold bg-slate-50 p-3 rounded-xl border border-slate-200">
          ⚡ {message}
        </p>
      </div>
    </div>
  );
}

function EmptyScanPanel() {
  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-8 text-center min-h-[480px] flex flex-col justify-center items-center space-y-4 shadow-xs">
      <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center border border-slate-200 text-slate-400 mb-2">
        <Camera className="w-7 h-7" />
      </div>
      <h4 className="text-slate-800 font-extrabold text-base">لا يوجد فحص طبي معروض حالياً</h4>
      <p className="text-slate-600 text-xs max-w-sm leading-relaxed mx-auto font-medium">
        اختر أحد النماذج المقترحة، أو ارفع ملف أشعة أو تحليل من جهازك، ثم شغّل التحليل. يمكنك أيضاً
        فتح دكتورك الشخصي في أي وقت لمناقشة النتيجة.
      </p>
    </div>
  );
}

function ReportPanel({
  scan,
  isChatbotConfirmed,
  onPrint,
  onAskDoctor
}: {
  scan: MedicalScan;
  isChatbotConfirmed: boolean;
  onPrint: () => void;
  onAskDoctor: () => void;
}) {
  return (
    <div className="bg-white border border-slate-250/90 rounded-3xl p-6 shadow-sm relative overflow-hidden print:bg-white print:text-black" id="printable-report">
      <div className="absolute bottom-6 left-6 opacity-[0.03] pointer-events-none text-right">
        <span className="font-black text-7xl font-mono block text-slate-900">DIAGNOSTIC</span>
        <span className="font-black text-7xl font-mono block text-slate-900">AI SYSTEM</span>
      </div>

      <div className="flex items-center justify-between mb-4 print:hidden">
        <button
          onClick={onAskDoctor}
          className="flex items-center gap-1.5 text-xs font-extrabold text-[#0F8F8F] bg-[#0FA3A3]/10 border border-[#0FA3A3]/30 px-3.5 py-2 rounded-xl hover:bg-[#0FA3A3]/20"
        >
          <Bot className="w-3.5 h-3.5" /> اسأل دكتورك الشخصي
        </button>
        <button
          onClick={onPrint}
          className="p-1 px-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs border border-slate-200 flex items-center gap-1.5 font-bold"
        >
          <Printer className="w-3.5 h-3.5 text-slate-500" />
          <span>طباعة التقرير</span>
        </button>
      </div>

      <div className="border-b-2 border-slate-100 pb-4 mb-5 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-center sm:text-right">
          <div className="flex items-center justify-center sm:justify-start gap-2">
            <div className="w-7 h-7 bg-[#0FA3A3]/10 rounded-lg border border-[#0FA3A3]/30 flex items-center justify-center">🩺</div>
            <h4 className="font-black text-slate-850 text-base">مركز التنبؤ الطبي المتكامل</h4>
          </div>
          <p className="text-[10px] text-slate-400 mt-0.5 font-bold">سجل التنسيق الإشعاعي الرقمي للتشخيص المتقدم</p>
        </div>
        <div className="text-center sm:text-left text-xs text-slate-400 font-mono">
          <p className="font-bold text-[#0F8F8F]">ID: {scan.id}</p>
          <p className="mt-1 font-bold">
            التاريخ: {new Date(scan.uploadedAt).toLocaleDateString("ar-EG", { year: "numeric", month: "long", day: "numeric" })}
          </p>
        </div>
      </div>

      {(scan as any).diagnosisSource === "mock" ? (
        <div className="mb-4 flex items-start gap-2 text-[11px] font-bold text-rose-700 bg-rose-50 border border-rose-200 px-3 py-2.5 rounded-xl">
          <span>⚠️</span>
          <span>
            هذا تشخيص <b>تجريبي (Demo)</b> غير حقيقي — لم يتصل النظام بـ Gemini فعلياً (تحقق من
            GEMINI_API_KEY في ملف .env وأعد تشغيل السيرفر).
          </span>
        </div>
      ) : (scan as any).diagnosisSource === "gemini" ? (
        <div className="mb-4 inline-flex items-center gap-1.5 text-[10px] font-extrabold text-[#0F8F8F] bg-[#0FA3A3]/10 border border-[#0FA3A3]/30 px-3 py-1.5 rounded-full">
          <Activity className="w-3 h-3" /> تشخيص حقيقي من Gemini AI
        </div>
      ) : null}

      {(scan as any).typeMismatchWarning && (
        <div className="mb-4 flex items-start gap-2 text-[11px] font-bold text-amber-700 bg-amber-50 border border-amber-200 px-3 py-2.5 rounded-xl">
          <span>⚠️</span>
          <span>{(scan as any).typeMismatchWarning}</span>
        </div>
      )}

      {isChatbotConfirmed && (
        <div className="mb-4 inline-flex items-center gap-1.5 text-[10px] font-extrabold text-[#0F8F8F] bg-[#0FA3A3]/10 border border-[#0FA3A3]/30 px-3 py-1.5 rounded-full">
          <Bot className="w-3 h-3" /> تشخيص معتمد من دكتورك الشخصي
        </div>
      )}

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-200/80 text-xs mb-5">
        <div>
          <span className="text-slate-500 block font-bold">اسم المريض:</span>
          <strong className="text-slate-800 font-extrabold">{scan.patientName}</strong>
        </div>
        <div>
          <span className="text-slate-500 block font-bold">العمر / الجنس:</span>
          <strong className="text-slate-800 font-extrabold">
            {scan.patientAge || 24} عاماً / {scan.patientGender || "ذكر"}
          </strong>
        </div>
        <div>
          <span className="text-slate-500 block font-bold">نوع الفحص:</span>
          <strong className="text-slate-800 font-extrabold">{scan.scanType}</strong>
        </div>
        <div>
          <span className="text-slate-500 block font-bold">رئيس قسم التشخيص:</span>
          <strong className="text-slate-800 font-extrabold">{scan.doctorName || "د. أحمد إبراهيم"}</strong>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-5 items-start">
        <div className="md:col-span-2 space-y-2 text-center">
          <div className="w-full h-44 bg-slate-100 rounded-2xl overflow-hidden border border-slate-200 shadow-xs relative">
            <img src={scan.imageUrl} className="w-full h-full object-cover" alt="Pathology scan target" referrerPolicy="no-referrer" />
            <div className="absolute top-2 right-2 bg-white/95 px-2.5 py-0.5 rounded-lg text-[10px] text-[#0F8F8F] border border-[#0FA3A3]/30 font-extrabold font-mono">
              {scan.scanType}
            </div>
          </div>
        </div>

        <div className="md:col-span-3 space-y-4">
          <div>
            <span className="text-[11px] text-slate-400 font-bold block">التشخيص النهائي المرجح بواسطة AI:</span>
            <h3 className="font-extrabold text-slate-800 text-lg flex items-center gap-1.5 mt-0.5">
              <Activity className="w-5 h-5 text-[#0FA3A3]" />
              <span>{scan.result?.diagnosis}</span>
            </h3>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-center">
              <span className="text-[10px] text-slate-500 block font-bold">نسبة ثقة الفحص:</span>
              <strong className="text-emerald-600 text-base font-extrabold font-mono">{scan.result?.confidence || 0}%</strong>
              <div className="w-full bg-slate-200 h-1.5 rounded mt-1.5 overflow-hidden">
                <div className="bg-emerald-600 h-full rounded" style={{ width: `${scan.result?.confidence || 0}%` }} />
              </div>
            </div>
            <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-center flex flex-col justify-center items-center">
              <span className="text-[10px] text-slate-500 block font-bold">مستوى خطورة الحالة:</span>
              <span
                className={`inline-block text-[10px] font-extrabold px-3 py-1 rounded-full mt-1.5 ${
                  scan.result?.severity === Severity.CRITICAL
                    ? "bg-rose-50 text-rose-600 border border-rose-100"
                    : scan.result?.severity === Severity.MODERATE
                    ? "bg-amber-50 text-amber-700 border border-amber-100"
                    : scan.result?.severity === Severity.MILD
                    ? "bg-blue-50 text-blue-600 border border-blue-100"
                    : "bg-emerald-50 text-emerald-600 border border-emerald-100"
                }`}
              >
                {scan.result?.severity === Severity.CRITICAL
                  ? "حرج / خطير"
                  : scan.result?.severity === Severity.MODERATE
                  ? "متوسط الاستقرار"
                  : scan.result?.severity === Severity.MILD
                  ? "خفيف / بسيط"
                  : "سليم (Normal)"}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-5 space-y-4 pt-4 border-t border-slate-100">
        <div>
          <h5 className="font-extrabold text-slate-800 text-xs mb-1.5">📖 التفسير السريري للأشعة (Clinical Report):</h5>
          <p className="text-slate-650 text-xs leading-relaxed pr-2">{scan.result?.reportArabic}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <h5 className="font-extrabold text-slate-800 text-xs mb-1.5">🔬 الملاحظات الهيكلية التفصيلية:</h5>
            <ul className="text-slate-600 text-xs space-y-1.5 pr-1 border-r border-slate-200">
              {scan.result?.findings.map((f, i) => (
                <li key={i} className="flex items-center gap-1.5 font-medium">
                  <span className="w-1.5 h-1.5 bg-[#0FA3A3] rounded-full shrink-0" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h5 className="font-extrabold text-slate-800 text-xs mb-1.5">🛡️ التوصيات الوقائية والعلاجية:</h5>
            <ul className="text-slate-600 text-xs space-y-1.5 pr-1 border-r border-slate-200">
              {scan.result?.recommendations.map((r, i) => (
                <li key={i} className="flex items-center gap-1.5 font-medium">
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full shrink-0" />
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-4 border-t border-dashed border-slate-250 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-right">
            <span className="text-[10px] text-slate-400 font-bold">التخصص الطبي الموصى بالمتابعة معه سريعاً:</span>
            <strong className="text-[#0F8F8F] font-extrabold block text-sm">{scan.result?.recommendedSpecialty}</strong>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-center text-xs">
              <span className="text-[9px] text-slate-400 font-bold block">إجازة الأخصائي</span>
              <span className="text-[10px] text-slate-600 font-bold">توقيع: د. أحمد إبراهيم</span>
            </div>
            <div className="w-14 h-14 bg-[#0FA3A3]/10 rounded-full border-2 border-dashed border-[#0FA3A3]/50 flex flex-col items-center justify-center text-[9px] text-[#0F8F8F] font-bold leading-tight rotate-12 select-none">
              <span className="text-[7px]">مستشفى AI</span>
              <span>معتمد</span>
              <span className="text-[7px]">✓ DIAGNOSED</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

'@

$chatbotPanelContent = @'
import React, { useEffect, useRef, useState } from "react";
import { Bot, Send, Sparkles, CheckCircle2, ShieldCheck, User as UserIcon, AlertTriangle, HelpCircle, Upload, FileText, Image as ImageIcon } from "lucide-react";
import { DiagnosticResult, Severity } from "../types";

interface MedicalChatbotProps {
  activeScanResult?: DiagnosticResult | null;
  onReport?: (report: any, kind: string) => void;
  onUploadFile?: (file: File, kind: "image" | "document") => void;
}

interface ChatMessage {
  id: string;
  sender: "user" | "bot";
  text: string;
  timestamp: string;
}

const QUICK_QUESTIONS = [
  { icon: UserIcon, label: "من الطبيب البديل؟" },
  { icon: AlertTriangle, label: "هل حالتي خطيرة؟" },
  { icon: HelpCircle, label: "اشرح التشخيص بالتفصيل" }
];

export default function MedicalChatbotPanel({ activeScanResult, onReport, onUploadFile }: MedicalChatbotProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      sender: "bot",
      text: activeScanResult
        ? `أهلاً بك يا صديقي الفاضل وصحتك تهمنا تماماً. لقد قمت بمراجعة تقرير الأشعة الخاص بك والمشخص على أنه: (${activeScanResult.diagnosis}) وبمستوى خطورة (${activeScanResult.severity === Severity.CRITICAL ? "حرج" : activeScanResult.severity === Severity.MODERATE ? "متوسط" : activeScanResult.severity === Severity.MILD ? "خفيف" : "سليم"}).\n\nأنا هنا كطبيبك الرقمي لمساعدتك في فهم المصطلحات، ودرجات السلامة، وطمأنتك بكل السبل. اسألني أي سؤال يخطر ببالك، أو ارفع أشعة أو تحليل جديد وسأقارنه وأشرحه لك بالتبسيط اللازم.`
        : "مرحباً بك 👋 أنا دكتورك الشخصي. استطيع مساعدتك في تفسير التقرير الحالي أو الإجابة عن أسئلتك الطبية بشكل مبسط ومفيد.",
      timestamp: new Date().toISOString()
    }
  ]);
  const [draft, setDraft] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);
  const docInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const formatTime = (iso: string) =>
    new Date(iso).toLocaleTimeString("ar-EG", { hour: "2-digit", minute: "2-digit" });

  const sendMessage = async (event?: React.FormEvent, presetText?: string) => {
    event?.preventDefault();
    const value = (presetText ?? draft).trim();
    if (!value) return;

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: "user",
      text: value,
      timestamp: new Date().toISOString()
    };

    const nextMessages = [...messages, userMessage];
    setMessages(nextMessages);
    setDraft("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: nextMessages,
          activeScanResult
        })
      });

      const data = await response.json();
      const botReply = data?.text || "عذراً، لم أتمكن من توليد رد مناسب حالياً.";
      setMessages((prev) => [
        ...prev,
        { id: `bot-${Date.now()}`, sender: "bot", text: botReply, timestamp: new Date().toISOString() }
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `bot-${Date.now()}`,
          sender: "bot",
          text: "تعذر الاتصال بالخادم الآن. جرّب مرة أخرى بعد قليل.",
          timestamp: new Date().toISOString()
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFilePicked = (e: React.ChangeEvent<HTMLInputElement>, kind: "image" | "document") => {
    const file = e.target.files?.[0];
    if (!file) return;
    setMessages((prev) => [
      ...prev,
      {
        id: `user-file-${Date.now()}`,
        sender: "user",
        text: kind === "image" ? `📎 تم إرفاق صورة أشعة: ${file.name}` : `📎 تم إرفاق ملف تحليل: ${file.name}`,
        timestamp: new Date().toISOString()
      }
    ]);
    onUploadFile?.(file, kind);
    e.target.value = "";
  };

  return (
    <div className="flex h-full flex-col bg-[#0B1B2B] text-slate-100">
      {/* header */}
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#19C9B6]/15 text-[#2DD4BF]">
            <Bot className="h-4 w-4" />
          </div>
          <div>
            <p className="text-sm font-extrabold text-white">مستشار طبي ذكي — إرشادي فوري فائق</p>
            <p className="text-[10px] text-slate-400">متصل الآن</p>
          </div>
        </div>
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400">
          <ShieldCheck className="h-3.5 w-3.5" />
        </span>
      </div>

      {/* active report summary chip */}
      {activeScanResult && (
        <div className="mx-4 mt-3 flex items-start gap-2 rounded-2xl border border-[#19C9B6]/25 bg-[#0F2635] px-3.5 py-2.5">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#2DD4BF]" />
          <div>
            <p className="text-[11px] font-bold text-[#2DD4BF]">متصل بتقرير الأشعة النشط بذكاء كامل:</p>
            <p className="text-[11px] text-slate-300 mt-0.5">{activeScanResult.diagnosis}</p>
          </div>
        </div>
      )}

      {/* messages */}
      <div className="flex-1 space-y-3 overflow-y-auto p-4">
        {messages.map((message) => (
          <div key={message.id} className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}>
            <div
              className={`relative max-w-[92%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-line ${
                message.sender === "user"
                  ? "bg-[#19C9B6]/15 border border-[#19C9B6]/30 text-slate-100"
                  : "bg-[#122435] border border-white/5 text-slate-200"
              }`}
            >
              {message.sender === "bot" && <Sparkles className="absolute -top-2 left-3 h-4 w-4 text-[#2DD4BF]" />}
              {message.text}
              <p className="mt-2 text-[9px] text-slate-500">{formatTime(message.timestamp)}</p>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="rounded-2xl border border-white/5 bg-[#122435] px-3 py-2 text-sm text-slate-400">
              <span className="inline-flex items-center gap-2">
                <Sparkles className="h-3.5 w-3.5 animate-pulse text-[#2DD4BF]" />
                جارٍ تجهيز الرد...
              </span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* quick suggested questions */}
      <div className="px-4 pb-1">
        <p className="text-[10px] text-slate-500 mb-2">💡 انقر على أحد الأسئلة السريعة المقترحة لحالتك:</p>
        <div className="flex flex-wrap gap-2 justify-end">
          {QUICK_QUESTIONS.map(({ icon: Icon, label }) => (
            <button
              key={label}
              onClick={() => sendMessage(undefined, label)}
              disabled={isLoading}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#19C9B6]/40 bg-[#122435] px-3 py-1.5 text-[10px] font-bold text-[#2DD4BF] shadow-[0_0_10px_rgba(25,201,182,0.35)] hover:shadow-[0_0_16px_rgba(25,201,182,0.55)] hover:border-[#19C9B6]/70 transition-shadow disabled:opacity-40 disabled:shadow-none"
            >
              <Icon className="h-3 w-3" />
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* in-chat file upload */}
      <div className="mx-4 mt-3 rounded-2xl border border-dashed border-white/10 bg-[#0F2233] p-4 text-center">
        <div className="mx-auto mb-1 flex h-9 w-9 items-center justify-center rounded-full bg-[#19C9B6]/15 text-[#2DD4BF]">
          <Upload className="h-4 w-4" />
        </div>
        <p className="text-xs font-bold text-slate-200">إرفاق فحص طبي أو تحليل من جهازك</p>
        <p className="text-[10px] text-slate-500 mt-0.5">يتعرف النظام على النوع تلقائياً دون تحديد مسبق</p>
        <div className="mt-3 flex flex-col sm:flex-row gap-2">
          <button
            onClick={() => docInputRef.current?.click()}
            className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-[#122435] px-3 py-2 text-[11px] font-bold text-slate-300 hover:border-[#19C9B6]/40"
          >
            <FileText className="h-3.5 w-3.5" />
            رفع تحليل طبي (صورة / PDF / CSV / TXT)
          </button>
          <button
            onClick={() => imageInputRef.current?.click()}
            className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#19C9B6] px-3 py-2 text-[11px] font-bold text-[#062A26] hover:bg-[#2DD4BF]"
          >
            <ImageIcon className="h-3.5 w-3.5" />
            رفع صورة أشعة
          </button>
        </div>
        <input ref={imageInputRef} type="file" accept="image/*" className="hidden" onChange={(e) => handleFilePicked(e, "image")} />
        <input
          ref={docInputRef}
          type="file"
          accept="image/*,.pdf,.csv,.txt"
          className="hidden"
          onChange={(e) => handleFilePicked(e, "document")}
        />
      </div>

      {activeScanResult && onReport && (
        <div className="mx-4 mt-2">
          <button
            onClick={() => onReport(activeScanResult, "xray")}
            className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#19C9B6]/30 bg-[#19C9B6]/10 px-3 py-2 text-[11px] font-bold text-[#2DD4BF]"
          >
            <CheckCircle2 className="h-3.5 w-3.5" />
            اعتماد هذا التقرير كتشخيص نهائي
          </button>
        </div>
      )}

      {/* input */}
      <form onSubmit={sendMessage} className="p-4">
        <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-[#122435] px-2 py-2">
          <input
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder="اسأل الدكتور شيئاً بخصوص فحصك..."
            className="flex-1 border-0 bg-transparent px-2 py-1 text-sm text-slate-100 placeholder:text-slate-500 outline-none"
          />
          <button
            type="submit"
            disabled={isLoading || !draft.trim()}
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#19C9B6] text-[#062A26] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Send className="h-4 w-4" />
          </button>
        </div>
      </form>
    </div>
  );
}

'@

Set-Content -Path "src/components/PatientView.tsx" -Value $patientViewContent -Encoding UTF8
Set-Content -Path "src/components/MedicalChatbotPanel.tsx" -Value $chatbotPanelContent -Encoding UTF8
Write-Host "Done. Both files written correctly." -ForegroundColor Green
````

## File: graduation-project-main/src/components/Auth.tsx
````typescript
// ============================================================
// ملف: Auth.tsx (مكون المصادقة - نسخة محسّنة بالكامل)
// ============================================================

import React, { useState, useRef, useEffect } from "react";
import {
  User,
  Lock,
  Mail,
  User as UserIcon,
  Activity,
  Key,
  ChevronRight,
  Phone,
  ShieldCheck,
  Eye,
  EyeOff,
  CheckCircle,
} from "lucide-react";
import { z } from "zod"; // للتثبيت: npm install zod
import { UserRole, User as AppUser } from "../types";

// ------------------- دوال الـ API -------------------
const API_BASE_ENV =
  typeof import.meta !== "undefined" && (import.meta as any)?.env?.VITE_API_BASE
    ? String((import.meta as any).env.VITE_API_BASE)
    : "";

const SPECIALTY_SUGGESTIONS = [
  "القلب والأوعية الدموية",
  "الصدر والرئة",
  "العظام",
  "المخ والأعصاب",
  "الجلدية",
  "الأشعة",
  "العيون",
  "الجهاز الهضمي",
  "الباطنة العامة"
];

// Fallback مهم لتجنب إرسال الطلبات إلى الـ SPA بدل الـ API
// (وهذا يسبب عادةً: Unexpected end of JSON input لأن الرد يكون HTML)
// Prefer relative URLs when possible (same-origin) to avoid mismatch between Vite/Next origins.
const API_BASE = API_BASE_ENV && API_BASE_ENV.trim() !== "" ? API_BASE_ENV : "";


async function apiRequest<T>(
  endpoint: string,
  method: "POST" = "POST",
  body: any,
  signal?: AbortSignal
): Promise<T> {
  const url = API_BASE ? `${API_BASE}${endpoint}` : endpoint;

  const response = await fetch(url, {
    method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    signal,
  });

  // قراءة النص أولاً لتحديد هل هو JSON أم HTML/صفحة
  const text = await response.text();

  // محاولة Parse JSON فقط عند وجود شكل JSON
  let data: any = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = null;
  }

  if (!response.ok) {
    const serverError = data?.error;
    if (serverError) throw new Error(String(serverError));

    // إذا كان الرد HTML فهذا يعني أن الـ API غير صحيح/غير مشغول
    if (text && text.includes("<html")) {
      throw new Error(
        `الخادم لم يرجع JSON. تأكد أن الـ backend يعمل ويعرف مسار ${endpoint}. (URL: ${url})`
      );
    }

    throw new Error("حدث خطأ في الاتصال بالخادم.");
  }

  if (data === null) {
    // حتى لو response.ok=true لكن النص ليس JSON
    if (text && text.includes("<html")) {
      throw new Error(
        `الخادم لم يرجع JSON (HTML بدلًا منه). تأكد من ضبط VITE_API_BASE أو تشغيل backend. (URL: ${url})`
      );
    }
    throw new Error("الاستجابة لم تكن JSON صالحاً.");
  }

  return data as T;
}


// ------------------- دوال التحقق (Zod) -------------------
const loginSchema = z.object({
  email: z.string().email("البريد الإلكتروني غير صحيح"),
  password: z.string().min(6, "كلمة المرور يجب أن تكون 6 أحرف على الأقل"),
});


const registerSchema = z
  .object({
    name: z.string().min(2, "الاسم يجب أن يحتوي على حرفين على الأقل"),
    email: z.string().email("البريد الإلكتروني غير صحيح"),
    password: z.string().min(6, "كلمة المرور يجب أن تكون 6 أحرف على الأقل"),
    confirmPassword: z.string(),
    role: z.nativeEnum(UserRole),
    age: z.union([
      z.undefined(),
      z.coerce.number().int("العمر يجب أن يكون عدداً صحيحاً").min(1, "العمر غير صحيح").max(120, "العمر غير صحيح")
    ]),
    gender: z.string(),
    phone: z.string().optional(),
    specialty: z.string().optional(),
    specialtyLabel: z.string().optional(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "كلمة المرور غير متطابقة",
    path: ["confirmPassword"],
  })
  .refine((data) => data.role !== UserRole.DOCTOR || (data.specialtyLabel?.trim() || data.specialty?.trim()), {
    message: "يرجى كتابة التخصص الطبي",
    path: ["specialty"],
  });

// ------------------- المكون الرئيسي -------------------
interface AuthProps {
  onLoginSuccess: (user: AppUser, token: string) => void;
}

export default function Auth({ onLoginSuccess }: AuthProps) {
  // ---------- الحالات ----------
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  // حقول النموذج
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [name, setName] = useState("");
  const [role, setRole] = useState<UserRole>(UserRole.PATIENT);
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("ذكر");
  const [phone, setPhone] = useState("");
  const [specialty, setSpecialty] = useState("");

  // أخطاء الحقول (من Zod)
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  // إظهار/إخفاء كلمة المرور
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // إلغاء الطلبات
  const abortControllerRef = useRef<AbortController | null>(null);

  // ---------- مسح الحقول عند التبديل ----------
  const resetForm = () => {
    setEmail("");
    setPassword("");
    setConfirmPassword("");
    setName("");
    setAge("");
    setGender("ذكر");
    setPhone("");
    setSpecialty("");
    setFieldErrors({});
    setError(null);
    setSuccess(null);
  };

  const toggleMode = () => {
    setIsLogin(!isLogin);
    resetForm();
  };

  // ---------- إلغاء الطلب عند فك التركيب ----------
  useEffect(() => {
    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, []);

  // ---------- رسالة نجاح مؤقتة ----------
  useEffect(() => {
    if (success) {
      const timer = setTimeout(() => setSuccess(null), 5000);
      return () => clearTimeout(timer);
    }
  }, [success]);

  // ---------- دوال تسجيل الدخول التجريبي (بنقرة واحدة) ----------
  const handleQuickLogin = async (role: UserRole) => {
    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      // إلغاء أي طلب سابق
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
      const controller = new AbortController();
      abortControllerRef.current = controller;

      // نرسل فقط role إلى الخادم، وهو يعرف بيانات الحساب التجريبي
      const data = await apiRequest<{ user: AppUser; token: string }>(
        "/api/auth/demo",  // نقطة نهاية مخصصة للدخول التجريبي
        "POST",
        { role },
        controller.signal
      );
      onLoginSuccess(data.user, data.token);
    } catch (err: any) {
      if (err.name === "AbortError") return;
      setError(err.message || "فشل تسجيل الدخول التجريبي");
    } finally {
      setLoading(false);
      abortControllerRef.current = null;
    }
  };

  // ---------- معالج الإرسال الرئيسي ----------
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    setFieldErrors({});

    // التحقق حسب الوضع
    let validationResult;
    if (isLogin) {
      validationResult = loginSchema.safeParse({ email, password });
    } else {
      validationResult = registerSchema.safeParse({
        name,
        email,
        password,
        confirmPassword,
        role,
        age: age ? Number(age) : undefined,
        gender,
        phone,
        specialty: role === UserRole.DOCTOR ? specialty : undefined,
        specialtyLabel: role === UserRole.DOCTOR ? specialty : undefined,
      });
    }

    if (!validationResult.success) {
      const errors: Record<string, string> = {};
      // ZodError في versions مختلفة قد لا تعرض property errors بنفس الاسم
      const zodErr: any = validationResult.error;
      const issues: Array<any> = Array.isArray(zodErr?.issues)
        ? zodErr.issues
        : Array.isArray(zodErr?.errors)
          ? zodErr.errors
          : [];

      for (const err of issues) {
        const path0 = err?.path?.[0];
        if (path0) errors[String(path0)] = String(err.message || "");
      }

      setFieldErrors(errors);
      return;
    }



    setLoading(true);

    try {
      // إلغاء أي طلب سابق
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
      const controller = new AbortController();
      abortControllerRef.current = controller;

      const endpoint = isLogin ? "/api/auth/login" : "/api/auth/register";
      const body = isLogin
        ? { email, password }
        : {
            name,
            email,
            password,
            role,
            age: Number(age),
            gender,
            phone,
            specialty: role === UserRole.DOCTOR ? specialty : undefined,
            specialtyLabel: role === UserRole.DOCTOR ? specialty : undefined,
          };

      const data = await apiRequest<{ user: AppUser; token: string }>(
        endpoint,
        "POST",
        body,
        controller.signal
      );

      if (!isLogin) {
        setSuccess("✅ تم إنشاء الحساب بنجاح! جارٍ تسجيل الدخول...");
      }
      onLoginSuccess(data.user, data.token);
    } catch (err: any) {
      if (err.name === "AbortError") return;
      setError(err.message || "حدث خطأ غير متوقع");
    } finally {
      setLoading(false);
      abortControllerRef.current = null;
    }
  };

  // ---------- عرض الأخطاء ----------
  const renderFieldError = (field: string) => {
    return fieldErrors[field] ? (
      <p className="text-red-400 text-xs mt-1 mr-1">{fieldErrors[field]}</p>
    ) : null;
  };

  // ---------- واجهة المستخدم ----------
  return (
    <div
      className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-4 relative overflow-hidden font-sans text-right"
      dir="rtl"
    >
      {/* خلفيات زخرفية */}
      <div className="absolute top-1/4 -left-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 -right-1/4 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl" />

      <div className="w-full max-w-xl bg-slate-900/80 backdrop-blur-md border border-slate-800 rounded-2xl shadow-xl overflow-hidden z-10">
        {/* رأس الصفحة */}
        <div className="p-6 border-b border-slate-800 text-center bg-slate-900/50">
          <div className="inline-flex items-center justify-center p-3 bg-teal-500/10 rounded-xl mb-3 text-teal-400">
            <Activity className="w-8 h-8 animate-pulse text-teal-400" />
          </div>
          <h1 className="text-2xl font-bold bg-gradient-to-l from-teal-400 to-sky-400 bg-clip-text text-transparent">
            نظام التشخيص الطبي الذكي المستقبلـي
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Intelligent Medical Diagnostic System & Clinical AI Expert
          </p>
        </div>

        {/* حسابات تجريبية - بنقرة واحدة */}
        <div className="p-4 bg-slate-905 border-b border-slate-800/60 text-slate-300">
          <h3 className="text-xs font-semibold text-slate-400 mb-2 mr-1">
            دخول تجريبي فوري (بنقرة واحدة):
          </h3>
          <div className="grid grid-cols-3 gap-2">
            <button
              onClick={() => handleQuickLogin(UserRole.DOCTOR)}
              disabled={loading}
              className="flex items-center justify-center py-1.5 px-2 bg-teal-500/10 hover:bg-teal-500/20 border border-teal-500/30 text-teal-300 text-xs rounded-lg transition-transform hover:-translate-y-0.5 disabled:opacity-50"
            >
              دخول كطبيب 🩺
            </button>
            <button
              onClick={() => handleQuickLogin(UserRole.PATIENT)}
              disabled={loading}
              className="flex items-center justify-center py-1.5 px-2 bg-sky-500/10 hover:bg-sky-500/20 border border-sky-500/30 text-sky-300 text-xs rounded-lg transition-transform hover:-translate-y-0.5 disabled:opacity-50"
            >
              دخول كمريض 👤
            </button>
            <button
              onClick={() => handleQuickLogin(UserRole.ADMIN)}
              disabled={loading}
              className="flex items-center justify-center py-1.5 px-2 bg-violet-500/10 hover:bg-violet-500/20 border border-violet-500/30 text-violet-300 text-xs rounded-lg transition-transform hover:-translate-y-0.5 disabled:opacity-50"
            >
              دخول كمشرف ⚙️
            </button>
          </div>
        </div>

        {/* المحتوى الرئيسي */}
        <div className="p-6">
          {/* رسائل الخطأ والنجاح */}
          {error && (
            <div className="mb-4 p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-sm font-medium">
              ⚠️ {error}
            </div>
          )}
          {success && (
            <div className="mb-4 p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-lg text-emerald-400 text-sm font-medium flex items-center gap-2">
              <CheckCircle className="w-4 h-4" />
              {success}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* حقل الاسم (للتسجيل فقط) */}
            {!isLogin && (
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1">
                    الاسم الكامل <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="اسمك الثلاثي مع اللقب"
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg py-2.5 pr-10 pl-3 text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent text-right"
                    />
                    <UserIcon className="absolute right-3 top-3 w-4.5 h-4.5 text-slate-500" />
                  </div>
                  {renderFieldError("name")}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-400 mb-1">
                      نوع المستخدم <span className="text-red-500">*</span>
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setRole(UserRole.PATIENT)}
                        className={`py-2.5 px-2 rounded-lg border text-xs font-bold transition ${
                          role === UserRole.PATIENT
                            ? "bg-sky-500/20 border-sky-400 text-sky-300"
                            : "bg-slate-950 border-slate-800 text-slate-400"
                        }`}
                      >
                        👤 مريض
                      </button>
                      <button
                        type="button"
                        onClick={() => setRole(UserRole.DOCTOR)}
                        className={`py-2.5 px-2 rounded-lg border text-xs font-bold transition ${
                          role === UserRole.DOCTOR
                            ? "bg-teal-500/20 border-teal-400 text-teal-300"
                            : "bg-slate-950 border-slate-800 text-slate-400"
                        }`}
                      >
                        🩺 دكتور
                      </button>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-400 mb-1">
                      صلاحية الحساب
                    </label>
                    <div className="w-full bg-slate-950 border border-slate-800/80 text-slate-400 rounded-lg py-2.5 px-3 text-xs flex items-center justify-center gap-1">
                      <ShieldCheck className="w-4 h-4 text-teal-400" />
                      <span>ثقة تأكيدية مفعلة</span>
                    </div>
                  </div>
                </div>

                {role === UserRole.DOCTOR ? (
                  <div>
                    <label className="block text-xs font-medium text-slate-400 mb-1">
                      التخصص الطبي الدقيق <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      list="doctor-specialty-suggestions"
                      required={role === UserRole.DOCTOR}
                      value={specialty}
                      onChange={(e) => setSpecialty(e.target.value)}
                      placeholder="اكتب تخصصك أو اختر من الاقتراحات"
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg py-2.5 px-3 text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 text-right"
                    />
                    <datalist id="doctor-specialty-suggestions">
                      {SPECIALTY_SUGGESTIONS.map((label) => (
                        <option key={label} value={label} />
                      ))}
                    </datalist>
                    {renderFieldError("specialty")}
                  </div>
                ) : (
                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <label className="block text-xs font-medium text-slate-400 mb-1">
                        العمر <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="number"
                        required
                        value={age}
                        onChange={(e) => setAge(e.target.value)}
                        placeholder="24"
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg py-2.5 px-3 text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 text-center"
                      />
                      {renderFieldError("age")}
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-400 mb-1">
                        الجنس <span className="text-red-500">*</span>
                      </label>
                      <select
                        value={gender}
                        onChange={(e) => setGender(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg py-2.5 px-3 text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 text-right"
                      >
                        <option value="ذكر">ذكر</option>
                        <option value="أنثى">أنثى</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-400 mb-1">
                        الهاتف
                      </label>
                      <input
                        type="text"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="010..."
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg py-2.5 px-3 text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 text-center"
                      />
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* البريد الإلكتروني */}
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1">
                البريد الإلكتروني <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@medical.ai"
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg py-2.5 pr-10 pl-3 text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent text-right"
                />
                <Mail className="absolute right-3 top-3 w-4.5 h-4.5 text-slate-500" />
              </div>
              {renderFieldError("email")}
            </div>

            {/* كلمة المرور */}
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1">
                كلمة المرور <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg py-2.5 pr-10 pl-10 text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent text-right"
                />
                <Lock className="absolute right-3 top-3 w-4.5 h-4.5 text-slate-500" />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute left-3 top-2.5 text-slate-500 hover:text-slate-300 focus:outline-none"
                >
                  {showPassword ? (
                    <EyeOff className="w-4.5 h-4.5" />
                  ) : (
                    <Eye className="w-4.5 h-4.5" />
                  )}
                </button>
              </div>
              {renderFieldError("password")}
            </div>

            {/* تأكيد كلمة المرور (للتسجيل) */}
            {!isLogin && (
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">
                  تأكيد كلمة المرور <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg py-2.5 pr-10 pl-10 text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent text-right"
                  />
                  <Lock className="absolute right-3 top-3 w-4.5 h-4.5 text-slate-500" />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute left-3 top-2.5 text-slate-500 hover:text-slate-300 focus:outline-none"
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="w-4.5 h-4.5" />
                    ) : (
                      <Eye className="w-4.5 h-4.5" />
                    )}
                  </button>
                </div>
                {renderFieldError("confirmPassword")}
              </div>
            )}

            {/* زر الإرسال */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-gradient-to-r from-teal-500 to-sky-500 hover:from-teal-600 hover:to-sky-600 text-white font-semibold rounded-lg text-sm transition-all focus:outline-none focus:ring-2 focus:ring-teal-400 group flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <Activity className="w-5 h-5 animate-spin" />
                  <span>برجاء الانتظار... جاري المصادقة</span>
                </>
              ) : (
                <>
                  <span>
                    {isLogin ? "تسجيل الدخول للنظام" : "تهيئة وإنشاء الحساب الطبي"}
                  </span>
                  <ChevronRight className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          {/* رابط التبديل */}
          <div className="mt-6 text-center text-xs">
            <button
              type="button"
              onClick={toggleMode}
              className="text-teal-400 hover:text-teal-300 font-semibold focus:outline-none"
            >
              {isLogin
                ? "لا تملك حسابًا معتمدًا؟ اضغط هنا لإنشاء حساب مريض أو طبيب جديد"
                : "تمتلك حسابًا بالفعل؟ سجل الدخول الآن مباشرة"}
            </button>
          </div>
        </div>

        {/* تذييل */}
        <div className="p-4 border-t border-slate-800 text-center bg-slate-900/40 text-xs text-slate-500" />
      </div>
    </div>
  );
}
````

## File: graduation-project-main/src/components/ChatWidget.tsx
````typescript
import React, { useState, useEffect, useMemo, useRef, useCallback } from "react";
import { User } from "../types";
import {
  MessageCircle, X, Send, Search, Minus, Loader2, Phone, Video, Mic, MicOff
} from "lucide-react";
import { useLiveCall } from "../hooks/useLiveCall";
import LiveCallModal from "./LiveCallModal";
import {
  createSpeechRecognition,
  SpeechRecognitionLike,
  SpeechRecognitionWindow
} from "../lib/speech-recognition";

// ---------- Local types (chat-specific, not in the shared types file) ----------
export interface ChatMessage {
  id: string;
  senderId: string;
  senderRole: "doctor" | "patient";
  text: string;
  sentAt: string;
}

interface ConversationMeta {
  patientId: string;
  patientName: string;
  lastMessage?: string;
  lastMessageAt?: string;
  unreadCount: number;
}

interface OpenChatWindow {
  patientId: string;
  patientName: string;
  messages: ChatMessage[];
  loading: boolean;
  sending: boolean;
  draft: string;
  minimized: boolean;
  error: string | null;
}

interface ChatWidgetProps {
  /** Current doctor's id, used as the sender id when posting messages. */
  doctorId: string;
  /** Current doctor's display name, used when starting a call. */
  doctorName: string;
  /** Optional pre-fetched patient list (e.g. from the parent dashboard) to avoid a duplicate network call. */
  patients?: User[];
  /** How often to poll for new messages / unread counts, in ms. Default 12s. */
  pollIntervalMs?: number;
  /** Max number of chat windows open at once, like desktop Messenger. Default 3. */
  maxOpenWindows?: number;
}

function useDebouncedValue<T>(value: T, delayMs: number): T {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delayMs);
    return () => clearTimeout(timer);
  }, [value, delayMs]);
  return debounced;
}

const WINDOW_WIDTH = 320;
const WINDOW_GAP = 16;
const LAUNCHER_OFFSET = 24;

export default function ChatWidget({
  doctorId,
  doctorName,
  patients: patientsProp,
  pollIntervalMs = 12000,
  maxOpenWindows = 3
}: ChatWidgetProps) {
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [patients, setPatients] = useState<User[]>(patientsProp || []);
  const [conversations, setConversations] = useState<ConversationMeta[]>([]);
  const [panelLoading, setPanelLoading] = useState(true);
  const [panelError, setPanelError] = useState<string | null>(null);

  const [searchInput, setSearchInput] = useState("");
  const debouncedSearch = useDebouncedValue(searchInput, 250);

  const [openWindows, setOpenWindows] = useState<OpenChatWindow[]>([]);
  const [listeningPatientId, setListeningPatientId] = useState<string | null>(null);
  const [speechLanguage, setSpeechLanguage] = useState("ar-EG");

  const panelRef = useRef<HTMLDivElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const speechRecognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const draftBeforeVoiceRef = useRef("");
  const voiceCancelledRef = useRef(false);
  const voicePatientIdRef = useRef<string | null>(null);

  const call = useLiveCall();

  // ----- Fetch patient list (fallback if not provided by parent) -----
  useEffect(() => {
    if (patientsProp && patientsProp.length > 0) {
      setPatients(patientsProp);
      return;
    }
    (async () => {
      try {
        const res = await fetch("/api/patients");
        if (res.ok) setPatients(await res.json());
      } catch {
        // silently ignored — conversations list still works from /api/conversations alone
      }
    })();
  }, [patientsProp]);

  // ----- Fetch conversation metadata (unread counts, last message previews) -----
  const fetchConversations = useCallback(async (isBackground = false) => {
    if (!isBackground) setPanelLoading(true);
    try {
      const res = await fetch("/api/conversations");
      if (!res.ok) throw new Error("تعذر تحميل قائمة المحادثات.");
      const data: ConversationMeta[] = await res.json();
      setConversations(data);
      setPanelError(null);
    } catch (err: any) {
      setPanelError(err.message || "حدث خطأ أثناء تحميل المحادثات.");
    } finally {
      setPanelLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchConversations();
    const interval = setInterval(() => fetchConversations(true), pollIntervalMs);
    return () => clearInterval(interval);
  }, [fetchConversations, pollIntervalMs]);

  // Merge: every patient gets a row, even with no messages yet (so doctors can start new chats)
  const mergedConversations = useMemo(() => {
    const byId = new Map<string, ConversationMeta>();
    conversations.forEach(c => byId.set(c.patientId, c));
    patients.forEach(p => {
      if (!byId.has(p.id)) {
        byId.set(p.id, { patientId: p.id, patientName: p.name, unreadCount: 0 });
      } else {
        byId.get(p.id)!.patientName = byId.get(p.id)!.patientName || p.name;
      }
    });
    return Array.from(byId.values()).sort((a, b) => {
      if (a.unreadCount !== b.unreadCount) return b.unreadCount - a.unreadCount;
      const at = a.lastMessageAt ? new Date(a.lastMessageAt).getTime() : 0;
      const bt = b.lastMessageAt ? new Date(b.lastMessageAt).getTime() : 0;
      return bt - at;
    });
  }, [conversations, patients]);

  // Always show the full patient list — like Messenger's conversation list, no search-first UX
  const filteredConversations = useMemo(() => {
    const term = debouncedSearch.trim().toLowerCase();
    if (!term) return mergedConversations;
    return mergedConversations.filter(c => c.patientName.toLowerCase().includes(term));
  }, [mergedConversations, debouncedSearch]);

  const totalUnread = useMemo(
    () => mergedConversations.reduce((sum, c) => sum + (c.unreadCount || 0), 0),
    [mergedConversations]
  );

  useEffect(() => {
    if (!isPanelOpen) return;
    const handleClick = (e: MouseEvent) => {
      if (
        panelRef.current && !panelRef.current.contains(e.target as Node) &&
        launcherRef.current && !launcherRef.current.contains(e.target as Node)
      ) {
        setIsPanelOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [isPanelOpen]);

  const markConversationRead = useCallback((patientId: string) => {
    setConversations(prev => prev.map(c => c.patientId === patientId ? { ...c, unreadCount: 0 } : c));
    fetch(`/api/conversations/${patientId}/read`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ readerId: doctorId, role: "doctor" })
    }).catch(() => {});
  }, [doctorId]);

  const loadMessages = useCallback(async (patientId: string) => {
    try {
      const res = await fetch(`/api/conversations/${patientId}/messages`);
      if (!res.ok) throw new Error("تعذر تحميل الرسائل.");
      const messages: ChatMessage[] = await res.json();
      setOpenWindows(prev => prev.map(w =>
        w.patientId === patientId ? { ...w, messages, loading: false, error: null } : w
      ));
    } catch (err: any) {
      setOpenWindows(prev => prev.map(w =>
        w.patientId === patientId ? { ...w, loading: false, error: err.message || "حدث خطأ." } : w
      ));
    }
  }, []);

  const openChat = useCallback((meta: ConversationMeta) => {
    setIsPanelOpen(false);
    markConversationRead(meta.patientId);

    setOpenWindows(prev => {
      const existing = prev.find(w => w.patientId === meta.patientId);
      if (existing) {
        return [
          { ...existing, minimized: false },
          ...prev.filter(w => w.patientId !== meta.patientId)
        ];
      }
      const next: OpenChatWindow = {
        patientId: meta.patientId,
        patientName: meta.patientName,
        messages: [],
        loading: true,
        sending: false,
        draft: "",
        minimized: false,
        error: null
      };
      const trimmed = [next, ...prev];
      return trimmed.slice(0, maxOpenWindows);
    });

    loadMessages(meta.patientId);
  }, [loadMessages, markConversationRead, maxOpenWindows]);

  const closeChat = (patientId: string) => {
    if (voicePatientIdRef.current === patientId) {
      voiceCancelledRef.current = true;
      const recognition = speechRecognitionRef.current;
      speechRecognitionRef.current = null;
      voicePatientIdRef.current = null;
      recognition?.abort();
      setListeningPatientId(null);
    }
    setOpenWindows(prev => prev.filter(w => w.patientId !== patientId));
  };

  const toggleMinimize = (patientId: string) => {
    setOpenWindows(prev => prev.map(w =>
      w.patientId === patientId ? { ...w, minimized: !w.minimized } : w
    ));
  };

  const setDraft = (patientId: string, text: string) => {
    setOpenWindows(prev => prev.map(w => w.patientId === patientId ? { ...w, draft: text } : w));
  };

  const startVoiceInput = (patientId: string) => {
    if (speechRecognitionRef.current) {
      if (voicePatientIdRef.current !== patientId) {
        setOpenWindows(prev => prev.map(w => w.patientId === patientId
          ? { ...w, error: "أوقف التسجيل في المحادثة الأخرى قبل بدء تسجيل جديد." }
          : w
        ));
      }
      return;
    }
    if (listeningPatientId && listeningPatientId !== patientId) {
      setOpenWindows(prev => prev.map(w => w.patientId === patientId
        ? { ...w, error: "أوقف التسجيل في المحادثة الأخرى قبل بدء تسجيل جديد." }
        : w
      ));
      return;
    }

    voiceCancelledRef.current = false;
    voicePatientIdRef.current = patientId;
    draftBeforeVoiceRef.current = openWindows.find(w => w.patientId === patientId)?.draft || "";
    let recognition: SpeechRecognitionLike | null = null;
    recognition = createSpeechRecognition(window as SpeechRecognitionWindow, speechLanguage, {
      onStart: () => {
        if (speechRecognitionRef.current !== recognition) return;
        setListeningPatientId(patientId);
        setOpenWindows(prev => prev.map(w => w.patientId === patientId ? { ...w, error: null } : w));
      },
      onTranscript: transcript => {
        if (voiceCancelledRef.current || speechRecognitionRef.current !== recognition) return;
        setOpenWindows(prev => prev.map(w => {
          if (w.patientId !== patientId) return w;
          const separator = w.draft && !/\s$/.test(w.draft) ? " " : "";
          return { ...w, draft: `${w.draft}${separator}${transcript}` };
        }));
      },
      onError: recognitionError => {
        if (speechRecognitionRef.current !== recognition) return;
        speechRecognitionRef.current = null;
        voicePatientIdRef.current = null;
        setListeningPatientId(null);
        if (recognitionError === "aborted") return;
        const message = recognitionError === "not-allowed" || recognitionError === "service-not-allowed"
          ? "تم رفض إذن الميكروفون. اسمح للمتصفح باستخدام الميكروفون ثم حاول مرة أخرى."
          : "تعذر التقاط الصوت. تحقق من الميكروفون والاتصال الآمن بالمتصفح ثم حاول مرة أخرى.";
        setOpenWindows(prev => prev.map(w => w.patientId === patientId ? { ...w, error: message } : w));
      },
      onEnd: () => {
        if (speechRecognitionRef.current !== recognition) return;
        speechRecognitionRef.current = null;
        voicePatientIdRef.current = null;
        setListeningPatientId(null);
      }
    });

    if (!recognition) {
      voicePatientIdRef.current = null;
      setOpenWindows(prev => prev.map(w => w.patientId === patientId
        ? { ...w, error: "التعرف على الصوت غير مدعوم في هذا المتصفح. جرّب Chrome أو Edge، أو اكتب رسالتك." }
        : w
      ));
      return;
    }

    speechRecognitionRef.current = recognition;
    try {
      recognition.start();
    } catch {
      speechRecognitionRef.current = null;
      voicePatientIdRef.current = null;
      setListeningPatientId(null);
      setOpenWindows(prev => prev.map(w => w.patientId === patientId
        ? { ...w, error: "تعذر تشغيل الميكروفون، حاول مرة أخرى." }
        : w
      ));
    }
  };

  const stopVoiceInput = () => {
    speechRecognitionRef.current?.stop();
  };

  const cancelVoiceInput = (patientId: string) => {
    if (voicePatientIdRef.current !== patientId) return;
    voiceCancelledRef.current = true;
    const recognition = speechRecognitionRef.current;
    speechRecognitionRef.current = null;
    voicePatientIdRef.current = null;
    recognition?.abort();
    setListeningPatientId(null);
    setDraft(patientId, draftBeforeVoiceRef.current);
  };

  const toggleVoiceInput = (patientId: string) => {
    if (listeningPatientId === patientId) {
      stopVoiceInput();
      return;
    }
    startVoiceInput(patientId);
  };

  useEffect(() => () => {
    const recognition = speechRecognitionRef.current;
    speechRecognitionRef.current = null;
    if (!recognition) return;
    recognition.onresult = null;
    recognition.onerror = null;
    recognition.onend = null;
    recognition.abort();
  }, []);

  const sendMessage = async (patientId: string) => {
    const win = openWindows.find(w => w.patientId === patientId);
    if (!win || !win.draft.trim() || win.sending || listeningPatientId === patientId) return;

    const text = win.draft.trim();
    const optimisticId = `temp-${Date.now()}`;
    const optimisticMsg: ChatMessage = {
      id: optimisticId,
      senderId: doctorId,
      senderRole: "doctor",
      text,
      sentAt: new Date().toISOString()
    };

    setOpenWindows(prev => prev.map(w =>
      w.patientId === patientId
        ? { ...w, messages: [...w.messages, optimisticMsg], draft: "", sending: true, error: null }
        : w
    ));

    try {
      const res = await fetch(`/api/conversations/${patientId}/messages`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, senderId: doctorId, senderRole: "doctor" })
      });
      if (!res.ok) throw new Error("تعذر إرسال الرسالة.");
      const saved: ChatMessage = await res.json();

      setOpenWindows(prev => prev.map(w =>
        w.patientId === patientId
          ? { ...w, messages: w.messages.map(m => m.id === optimisticId ? saved : m), sending: false }
          : w
      ));
      fetchConversations(true);
    } catch (err: any) {
      setOpenWindows(prev => prev.map(w =>
        w.patientId === patientId
          ? {
              ...w,
              messages: w.messages.filter(m => m.id !== optimisticId),
              draft: text,
              sending: false,
              error: err.message || "تعذر إرسال الرسالة، حاول مرة أخرى."
            }
          : w
      ));
    }
  };

  const formatTime = (iso?: string) => {
    if (!iso) return "";
    return new Date(iso).toLocaleTimeString("ar-EG", { hour: "2-digit", minute: "2-digit" });
  };

  const initials = (name: string) => name.trim().charAt(0) || "؟";

  return (
    <div dir="rtl" className="font-sans">

      {/* ---------- Floating launcher button ---------- */}
      <button
        ref={launcherRef}
        onClick={() => setIsPanelOpen(o => !o)}
        aria-label={isPanelOpen ? "إغلاق قائمة الدردشة مع المرضى" : "فتح قائمة الدردشة مع المرضى"}
        aria-expanded={isPanelOpen}
        className="fixed bottom-6 left-6 z-40 w-14 h-14 rounded-full bg-gradient-to-br from-blue-600 to-sky-500 text-white shadow-lg shadow-blue-600/30 flex items-center justify-center hover:scale-105 active:scale-95 transition-transform cursor-pointer"
      >
        {isPanelOpen ? <X className="w-6 h-6" aria-hidden="true" /> : <MessageCircle className="w-6 h-6" aria-hidden="true" />}
        {!isPanelOpen && totalUnread > 0 && (
          <span
            className="absolute -top-1 -right-1 min-w-[20px] h-5 px-1 rounded-full bg-rose-500 text-white text-[10px] font-black flex items-center justify-center border-2 border-white"
            aria-hidden="true"
          >
            {totalUnread > 9 ? "9+" : totalUnread}
          </span>
        )}
      </button>

      {/* ---------- Conversations list panel (always shows the full patient list, Messenger-style) ---------- */}
      {isPanelOpen && (
        <div
          ref={panelRef}
          role="dialog"
          aria-label="قائمة الدردشة مع المرضى"
          className="fixed bottom-24 left-6 z-40 w-80 max-h-[28rem] bg-white border border-slate-200 rounded-3xl shadow-2xl flex flex-col overflow-hidden animate-fade-in"
        >
          <div className="p-4 border-b border-slate-100 bg-slate-50/60 flex items-center justify-between shrink-0">
            <h3 className="font-extrabold text-slate-800 text-sm flex items-center gap-1.5">
              <MessageCircle className="w-4 h-4 text-blue-600" aria-hidden="true" />
              الدردشة مع المرضى
            </h3>
            {totalUnread > 0 && (
              <span className="bg-rose-50 text-rose-600 border border-rose-100 text-[10px] font-bold px-2 py-0.5 rounded-full">
                {totalUnread} غير مقروءة
              </span>
            )}
          </div>

          {/* Optional quick filter — collapsed by default, list is the main view */}
          {mergedConversations.length > 6 && (
            <div className="p-3 border-b border-slate-100 shrink-0">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute top-1/2 -translate-y-1/2 right-3" aria-hidden="true" />
                <input
                  type="search"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  placeholder="بحث باسم المريض..."
                  aria-label="بحث في قائمة المرضى"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 pr-9 pl-3 text-xs text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
              </div>
            </div>
          )}

          <div className="overflow-y-auto flex-1">
            {panelLoading ? (
              <div className="flex flex-col items-center justify-center py-10 gap-2 text-slate-400" role="status">
                <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
                <span className="text-[11px] font-bold">جاري تحميل المحادثات...</span>
              </div>
            ) : panelError ? (
              <div className="p-4 text-center">
                <p className="text-rose-600 text-[11px] font-bold mb-2">{panelError}</p>
                <button
                  onClick={() => fetchConversations()}
                  className="text-[11px] font-bold text-blue-600 bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-lg cursor-pointer"
                >
                  إعادة المحاولة
                </button>
              </div>
            ) : filteredConversations.length === 0 ? (
              <p className="text-slate-400 text-[11px] font-bold text-center py-10">لا يوجد مرضى بعد.</p>
            ) : (
              <ul>
                {filteredConversations.map(conv => (
                  <li key={conv.patientId}>
                    <button
                      onClick={() => openChat(conv)}
                      aria-label={`فتح محادثة مع ${conv.patientName}${conv.unreadCount > 0 ? `, ${conv.unreadCount} رسالة غير مقروءة` : ""}`}
                      className="w-full flex items-center gap-3 px-4 py-3 hover:bg-slate-50 transition-colors text-right cursor-pointer border-b border-slate-50 last:border-b-0"
                    >
                      <div className="w-10 h-10 rounded-full bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center font-black text-sm shrink-0">
                        {initials(conv.patientName)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <span className={`text-xs truncate ${conv.unreadCount > 0 ? "font-black text-slate-900" : "font-bold text-slate-700"}`}>
                            {conv.patientName}
                          </span>
                          {conv.lastMessageAt && (
                            <span className="text-[9px] text-slate-400 font-mono shrink-0">{formatTime(conv.lastMessageAt)}</span>
                          )}
                        </div>
                        <p className={`text-[11px] truncate ${conv.unreadCount > 0 ? "text-slate-700 font-bold" : "text-slate-400"}`}>
                          {conv.lastMessage || "ابدأ محادثة جديدة"}
                        </p>
                      </div>
                      {conv.unreadCount > 0 && (
                        <span className="w-5 h-5 rounded-full bg-blue-600 text-white text-[10px] font-black flex items-center justify-center shrink-0">
                          {conv.unreadCount > 9 ? "9+" : conv.unreadCount}
                        </span>
                      )}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}

      {/* ---------- Floating mini chat windows (Messenger-style, stacked) ---------- */}
      {openWindows.map((win, index) => {
        const left = LAUNCHER_OFFSET + (WINDOW_WIDTH + WINDOW_GAP) * index;
        return (
          <div
            key={win.patientId}
            role="dialog"
            aria-label={`محادثة مع ${win.patientName}`}
            style={{ left: `${left}px`, width: `${WINDOW_WIDTH}px` }}
            className={`fixed bottom-0 z-30 bg-white border border-slate-200 rounded-t-2xl shadow-2xl flex flex-col transition-all ${
              win.minimized ? "h-12" : "h-[26rem]"
            }`}
          >
            <div
              className="flex items-center justify-between px-3.5 py-2.5 border-b border-slate-100 bg-slate-50/70 rounded-t-2xl cursor-pointer shrink-0"
              onClick={() => toggleMinimize(win.patientId)}
            >
              <div className="flex items-center gap-2 min-w-0">
                <div className="w-7 h-7 rounded-full bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center font-black text-[11px] shrink-0">
                  {initials(win.patientName)}
                </div>
                <span className="text-xs font-extrabold text-slate-800 truncate">{win.patientName}</span>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  onClick={(e) => { e.stopPropagation(); call.startCall(win.patientId, win.patientName, "audio"); }}
                  aria-label="مكالمة صوتية"
                  title="مكالمة صوتية"
                  className="p-1.5 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors cursor-pointer"
                >
                  <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); call.startCall(win.patientId, win.patientName, "video"); }}
                  aria-label="مكالمة فيديو"
                  title="مكالمة فيديو"
                  className="p-1.5 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors cursor-pointer"
                >
                  <Video className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); toggleMinimize(win.patientId); }}
                  aria-label={win.minimized ? "استعادة نافذة الدردشة" : "تصغير نافذة الدردشة"}
                  className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); closeChat(win.patientId); }}
                  aria-label="إغلاق نافذة الدردشة"
                  className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {!win.minimized && (
              <>
                <div className="flex-1 overflow-y-auto px-3 py-3 space-y-2 bg-white">
                  {win.loading ? (
                    <div className="flex flex-col items-center justify-center h-full gap-2 text-slate-400" role="status">
                      <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
                      <span className="text-[11px] font-bold">جاري تحميل الرسائل...</span>
                    </div>
                  ) : win.messages.length === 0 ? (
                    <p className="text-slate-400 text-[11px] font-bold text-center py-8">لا توجد رسائل بعد. ابدأ المحادثة الآن.</p>
                  ) : (
                    win.messages.map(msg => (
                      <div
                        key={msg.id}
                        className={`flex ${msg.senderRole === "doctor" ? "justify-start" : "justify-end"}`}
                      >
                        <div
                          className={`max-w-[75%] rounded-2xl px-3 py-2 text-[11px] leading-relaxed ${
                            msg.senderRole === "doctor"
                              ? "bg-blue-600 text-white rounded-bl-sm"
                              : "bg-slate-100 text-slate-800 rounded-br-sm"
                          }`}
                        >
                          <p>{msg.text}</p>
                          <span className={`block text-[9px] mt-1 font-mono ${msg.senderRole === "doctor" ? "text-blue-100" : "text-slate-400"}`}>
                            {formatTime(msg.sentAt)}
                          </span>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                {win.error && (
                  <p className="px-3 py-1.5 text-[10px] font-bold text-rose-600 bg-rose-50 border-t border-rose-100" role="alert">
                    {win.error}
                  </p>
                )}

                <form
                  onSubmit={(e) => { e.preventDefault(); sendMessage(win.patientId); }}
                  className="p-2.5 border-t border-slate-100 shrink-0 space-y-2"
                >
                  {listeningPatientId === win.patientId && (
                    <div className="flex items-center justify-between gap-1 text-[9px] text-rose-700" role="status" aria-live="polite">
                      <span className="flex items-center gap-1">
                        <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" aria-hidden="true" />
                        جارٍ الاستماع — راجع النص قبل الإرسال.
                      </span>
                      <div className="flex items-center gap-1 shrink-0">
                        <button type="button" onClick={stopVoiceInput} className="font-bold" aria-label="إيقاف تسجيل الصوت">إيقاف</button>
                        <button type="button" onClick={() => cancelVoiceInput(win.patientId)} className="font-bold" aria-label="إلغاء تسجيل الصوت">إلغاء</button>
                      </div>
                    </div>
                  )}
                  <div className="flex justify-end">
                    <select
                      value={speechLanguage}
                      onChange={event => setSpeechLanguage(event.target.value)}
                      disabled={listeningPatientId !== null || win.sending}
                      aria-label="لغة الإملاء الصوتي"
                      dir="rtl"
                      className="h-7 max-w-[84px] rounded-lg border border-slate-200 bg-slate-50 px-1 text-[9px] font-bold text-slate-600 disabled:opacity-50"
                    >
                      <option value="ar-EG">العربية</option>
                      <option value="en-US">English</option>
                    </select>
                  </div>
                  <div dir="ltr" className="flex items-center gap-2 pl-14">
                    <input
                      type="text"
                      value={win.draft}
                      onChange={(e) => setDraft(win.patientId, e.target.value)}
                      placeholder="اكتب رسالتك..."
                      aria-label={`اكتب رسالة إلى ${win.patientName}`}
                      disabled={win.sending}
                      dir="auto"
                      className="flex-1 min-w-0 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 disabled:opacity-60"
                    />
                    <button
                      type="button"
                      onClick={() => toggleVoiceInput(win.patientId)}
                      disabled={win.sending || (!!listeningPatientId && listeningPatientId !== win.patientId)}
                      aria-label={listeningPatientId === win.patientId ? "إيقاف تسجيل الصوت" : "بدء الإملاء الصوتي"}
                      title={listeningPatientId === win.patientId ? "إيقاف التسجيل" : "بدء الإملاء الصوتي"}
                      className={`w-9 h-9 rounded-xl ${listeningPatientId === win.patientId ? "bg-rose-600 hover:bg-rose-700" : "bg-green-600 hover:bg-green-700"} text-white flex items-center justify-center transition-colors disabled:opacity-50 cursor-pointer shrink-0 ${listeningPatientId === win.patientId ? "animate-pulse" : ""}`}
                    >
                      {listeningPatientId === win.patientId ? <MicOff className="w-4 h-4" aria-hidden="true" /> : <Mic className="w-4 h-4" aria-hidden="true" />}
                    </button>
                    <button
                      type="submit"
                      disabled={win.sending || !win.draft.trim() || listeningPatientId === win.patientId}
                      aria-label="إرسال الرسالة"
                      className="w-9 h-9 rounded-xl bg-blue-600 hover:bg-blue-700 text-white flex items-center justify-center transition-colors disabled:opacity-50 cursor-pointer shrink-0"
                    >
                      {win.sending ? <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" /> : <Send className="w-4 h-4" aria-hidden="true" />}
                    </button>
                  </div>
                </form>
              </>
            )}
          </div>
        );
      })}

      <LiveCallModal
        status={call.status}
        callType={call.callType}
        remoteName={call.remoteName}
        incomingCall={call.incomingCall}
        muted={call.muted}
        cameraOff={call.cameraOff}
        errorMsg={call.errorMsg}
        localVideoRef={call.localVideoRef}
        remoteVideoRef={call.remoteVideoRef}
        remoteAudioRef={call.remoteAudioRef}
        onAccept={call.acceptCall}
        onReject={call.rejectCall}
        onEnd={call.endCall}
        onToggleMute={call.toggleMute}
        onToggleCamera={call.toggleCamera}
      />
    </div>
  );
}
````

## File: graduation-project-main/src/components/DoctorDashboard.tsx
````typescript
import React, { useState, useEffect, useMemo, useCallback, useRef } from "react";
import { User, MedicalScan, ScanType, ScanStatus, Severity, DashboardStats } from "../types";
import {
  Users, Layers, AlertCircle, FileText, Activity, Save,
  Trash2, Edit, X, Brain, CheckCircle, TrendingUp, Sparkles, Mic,
  Search, RefreshCw, ChevronDown, ChevronUp, Clock, Upload, ShieldCheck
} from "lucide-react";
import ChatWidget from "./ChatWidget";
import { useNotifications } from "../hooks/useNotifications";
import { DoctorNotificationBell } from "./DoctorNotificationBell";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  Legend, ResponsiveContainer, PieChart, Pie, Cell
} from "recharts";

interface DoctorDashboardProps {
  user: User;
}

interface VerificationDocument {
  name: string;
  mimeType: string;
  dataUrl: string;
  uploadedAt: string;
}

interface VerificationRequest {
  id: string;
  status: "pending" | "under_review" | "approved" | "rejected" | "more_info";
  specialty: string;
  specialtyLabel: string;
  licenseNumber: string;
  professionalInfo: string;
  yearsOfExperience: number;
  documents: VerificationDocument[];
  reviewerNote?: string;
  rejectionReason?: string;
  submittedAt: string;
  updatedAt: string;
  decisions: Array<{ action: string; adminName?: string; note?: string; reason?: string; createdAt: string }>;
}

// ---------- Small reusable hook: debounce any fast-changing value ----------
function useDebouncedValue<T>(value: T, delayMs: number): T {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delayMs);
    return () => clearTimeout(timer);
  }, [value, delayMs]);
  return debounced;
}

// ---------- Lightweight toast notification (replaces alert()) ----------
interface ToastMsg {
  id: number;
  text: string;
  kind: "success" | "error";
}

// ---------- Simple "load more" windowing for long lists (no extra deps) ----------
const SCANS_PAGE_SIZE = 8;

function getCurrentDiagnosis(scan: MedicalScan) {
  return scan.latestReview?.result || scan.result;
}

export default function DoctorDashboard({ user }: DoctorDashboardProps) {
  const { notifications, unreadCount, loading: notifLoading, error: notifError, markAsRead, markAllAsRead, filteredNotifications } = useNotifications({ user });
  const [showNotificationPanel, setShowNotificationPanel] = useState(false);

  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [scans, setScans] = useState<MedicalScan[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [verificationRequest, setVerificationRequest] = useState<VerificationRequest | null>(null);
  const [verificationLicense, setVerificationLicense] = useState("");
  const [verificationInfo, setVerificationInfo] = useState("");
  const [verificationYears, setVerificationYears] = useState("0");
  const [verificationDocuments, setVerificationDocuments] = useState<VerificationDocument[]>([]);
  const [verificationSubmitting, setVerificationSubmitting] = useState(false);
  const [verificationMessage, setVerificationMessage] = useState<string | null>(null);

  const [patients, setPatients] = useState<User[]>([]);
  const [selectedPatientId, setSelectedPatientId] = useState("");

  // Search & filter (debounced)
  const [searchInput, setSearchInput] = useState("");
  const debouncedSearch = useDebouncedValue(searchInput, 300);
  const [severityFilter, setSeverityFilter] = useState<Severity | "ALL">("ALL");
  const [showPatientRecord, setShowPatientRecord] = useState(false);

  // Pagination-style "virtualization" for large lists
  const [visibleScansCount, setVisibleScansCount] = useState(SCANS_PAGE_SIZE);
  // Edit Diagnosis modal states
  const [editingScan, setEditingScan] = useState<MedicalScan | null>(null);
  const [editDiagnosis, setEditDiagnosis] = useState("");
  const [editConfidence, setEditConfidence] = useState(100);
  const [editNormalConfidence, setEditNormalConfidence] = useState(0);
  const [editReportArabic, setEditReportArabic] = useState("");
  const [editFindings, setEditFindings] = useState("");
  const [editRecommendations, setEditRecommendations] = useState("");
  const [editRecommendedSpecialty, setEditRecommendedSpecialty] = useState("");
  const [editSeverity, setEditSeverity] = useState<Severity>(Severity.NORMAL);
  const [saveLoading, setSaveLoading] = useState(false);
  const [confidenceWarning, setConfidenceWarning] = useState<string | null>(null);

  // Delete confirmation modal (replaces window.confirm)
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  // Toasts (replaces alert())
  const [toasts, setToasts] = useState<ToastMsg[]>([]);
  const toastIdRef = useRef(0);

  const pushToast = useCallback((text: string, kind: "success" | "error" = "success") => {
    const id = ++toastIdRef.current;
    setToasts(prev => [...prev, { id, text, kind }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4000);
  }, []);

  // Fetch all dashboard data from full stack endpoints
  const fetchDashboardData = useCallback(async (isRefresh = false) => {
    if (isRefresh) setRefreshing(true);
    try {
      // Use allSettled so one failing endpoint doesn't blank out the whole dashboard
      const [statsRes, scansRes, patientsRes] = await Promise.allSettled([
        fetch("/api/dashboard/stats"),
        fetch("/api/scans"),
        fetch("/api/patients")
      ]);

      const problems: string[] = [];

      if (statsRes.status === "fulfilled" && statsRes.value.ok) {
        setStats(await statsRes.value.json());
      } else {
        problems.push("الإحصائيات");
      }

      if (scansRes.status === "fulfilled" && scansRes.value.ok) {
        setScans(await scansRes.value.json());
      } else {
        problems.push("سجلات الفحوصات");
      }

      if (patientsRes.status === "fulfilled" && patientsRes.value.ok) {
        setPatients(await patientsRes.value.json());
      } else {
        problems.push("قائمة المرضى");
      }

      if (problems.length > 0) {
        setError(`تعذر تحميل: ${problems.join("، ")}. باقي البيانات المتاحة معروضة أدناه.`);
      } else {
        setError(null);
      }

      setLastUpdated(new Date());
    } catch (err: any) {
      setError(err.message || "حدث خطأ غير متوقع أثناء تحميل البيانات.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    if (user.verificationStatus === "approved") {
      fetchDashboardData();
    } else {
      setLoading(false);
    }
  }, [fetchDashboardData, user.verificationStatus]);

  useEffect(() => {
    const loadVerification = async () => {
      try {
        const response = await fetch("/api/doctor-verifications/me");
        if (response.ok) setVerificationRequest(await response.json());
      } catch {
        setVerificationRequest(null);
      }
    };
    loadVerification();
  }, [user.id]);

  // Reset pagination when filters change
  useEffect(() => {
    setVisibleScansCount(SCANS_PAGE_SIZE);
  }, [debouncedSearch, severityFilter, selectedPatientId]);

  // ----- Delete flow (accessible confirm modal instead of window.confirm) -----
  const requestDeleteScan = (id: string) => setPendingDeleteId(id);
  const cancelDeleteScan = () => setPendingDeleteId(null);

  const confirmDeleteScan = async () => {
    if (!pendingDeleteId) return;
    setDeleteLoading(true);
    try {
      const response = await fetch(`/api/scans/${pendingDeleteId}`, { method: "DELETE" });
      if (!response.ok) throw new Error("تعذر إتمام عملية حذف السجل.");
      pushToast("تم حذف السجل الطبي بنجاح.", "success");
      setPendingDeleteId(null);
      await fetchDashboardData(true);
    } catch (err: any) {
      pushToast(err.message || "حدث خطأ أثناء الحذف.", "error");
    } finally {
      setDeleteLoading(false);
    }
  };

  // Open Physician Editor dialog
  const handleOpenEditModal = (scan: MedicalScan) => {
    const currentDiagnosis = getCurrentDiagnosis(scan);
    setEditingScan(scan);
    setEditDiagnosis(currentDiagnosis?.diagnosis || "");
    setEditConfidence(currentDiagnosis?.confidence ?? 100);
    setEditNormalConfidence(currentDiagnosis?.normalConfidence ?? 0);
    setEditReportArabic(currentDiagnosis?.reportArabic || "");
    setEditFindings(currentDiagnosis?.findings?.join("\n") || "");
    setEditRecommendations(currentDiagnosis?.recommendations?.join("\n") || "");
    setEditRecommendedSpecialty(currentDiagnosis?.recommendedSpecialty || "");
    setEditSeverity(currentDiagnosis?.severity || Severity.NORMAL);
    setConfidenceWarning(null);
  };

  // Close Editor dialog
  const handleCloseEditModal = () => {
    setEditingScan(null);
    setConfidenceWarning(null);
  };

  // Validate confidence values don't logically conflict
  useEffect(() => {
    if (!editingScan) return;
    if (editConfidence + editNormalConfidence > 100) {
      setConfidenceWarning("مجموع نسبة الثقة بالتشخيص ونسبة سلامة الأنسجة أكبر من 100%. برجاء المراجعة.");
    } else {
      setConfidenceWarning(null);
    }
  }, [editConfidence, editNormalConfidence, editingScan]);

  // Submit revised clinical findings & save directly to server
  const handleSaveDiagnosis = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingScan) return;

    if (editConfidence + editNormalConfidence > 100) {
      pushToast("لا يمكن الحفظ: مجموع النسبتين أكبر من 100%.", "error");
      return;
    }

    setSaveLoading(true);
    try {
      const findingsArray = editFindings.split("\n").filter(f => f.trim() !== "");
      const recsArray = editRecommendations.split("\n").filter(r => r.trim() !== "");

      const response = await fetch(`/api/scans/${editingScan.id}/diagnosis`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          diagnosis: editDiagnosis,
          confidence: editConfidence,
          normalConfidence: editNormalConfidence,
          reportArabic: editReportArabic,
          findings: findingsArray,
          recommendedSpecialty: editRecommendedSpecialty,
          severity: editSeverity,
          recommendations: recsArray
        })
      });

      if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(
        errorData.error || "فشلت عملية حفظ التعديلات المقترحة على الخادم."
      );

      pushToast("تم حفظ التقرير الطبي بنجاح.", "success");
      await fetchDashboardData(true);
      handleCloseEditModal();
    } catch (err: any) {
      pushToast(err.message || "حدث خطأ أثناء الحفظ.", "error");
    } finally {
      setSaveLoading(false);
    }
  };

  // ----- Derived / filtered / paginated data -----
  const filteredScans = useMemo(() => {
    const term = debouncedSearch.trim().toLowerCase();
    return scans.filter(scan => {
      if (selectedPatientId && scan.patientId !== selectedPatientId) return false;
      const currentDiagnosis = getCurrentDiagnosis(scan);
      const matchesSeverity = severityFilter === "ALL" || currentDiagnosis?.severity === severityFilter;
      if (!matchesSeverity) return false;
      if (!term) return true;
      const haystack = [
        scan.patientName,
        scan.scanType,
        currentDiagnosis?.diagnosis
      ].filter(Boolean).join(" ").toLowerCase();
      return haystack.includes(term);
    });
  }, [scans, debouncedSearch, severityFilter, selectedPatientId]);

  const visibleScans = filteredScans.slice(0, visibleScansCount);

  const handleVerificationDocuments = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    if (files.length === 0) return;
    if (files.length > 5) {
      setVerificationMessage("يمكن رفع خمسة مستندات كحد أقصى.");
      return;
    }
    Promise.all(files.map(file => new Promise<VerificationDocument>((resolve, reject) => {
      if (!["application/pdf", "image/jpeg", "image/png"].includes(file.type)) {
        reject(new Error("يسمح فقط بملفات PDF وJPG وPNG."));
        return;
      }
      if (file.size > 8 * 1024 * 1024) {
        reject(new Error("حجم المستند يجب ألا يتجاوز 8 ميجابايت."));
        return;
      }
      const reader = new FileReader();
      reader.onload = () => resolve({
        name: file.name,
        mimeType: file.type,
        dataUrl: String(reader.result),
        uploadedAt: new Date().toISOString()
      });
      reader.onerror = () => reject(new Error("تعذر قراءة المستند."));
      reader.readAsDataURL(file);
    }))).then(documents => {
      setVerificationDocuments(documents);
      setVerificationMessage(null);
    }).catch((error: Error) => setVerificationMessage(error.message));
  };

  const submitVerification = async () => {
    if (!verificationLicense.trim() || !verificationInfo.trim() || verificationDocuments.length === 0) {
      setVerificationMessage("أكمل رقم الترخيص والبيانات المهنية وارفع مستنداً واحداً على الأقل.");
      return;
    }
    setVerificationSubmitting(true);
    setVerificationMessage(null);
    try {
      const response = await fetch("/api/doctor-verifications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          specialty: user.specialty,
          specialtyLabel: user.specialtyLabel || user.specialty,
          licenseNumber: verificationLicense.trim(),
          professionalInfo: verificationInfo.trim(),
          yearsOfExperience: Number(verificationYears) || 0,
          documents: verificationDocuments
        })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "تعذر إرسال طلب التحقق.");
      setVerificationRequest(data);
      setVerificationDocuments([]);
      setVerificationMessage("تم إرسال طلب التحقق بنجاح وبانتظار مراجعة الإدارة.");
    } catch (error: any) {
      setVerificationMessage(error.message || "تعذر إرسال طلب التحقق.");
    } finally {
      setVerificationSubmitting(false);
    }
  };

  const formatLastUpdated = (date: Date) =>
    date.toLocaleTimeString("ar-EG", { hour: "2-digit", minute: "2-digit", second: "2-digit" });

  // Color constants for charts
  const COLORS = ["#0ea5e9", "#14b8a6", "#8b5cf6", "#f43f5e", "#f59e0b"];

  if (loading) {
    return (
      <div className="min-h-[400px] flex flex-col justify-center items-center space-y-4" dir="rtl" role="status" aria-live="polite">
        <Activity className="w-10 h-10 animate-spin text-blue-600" aria-hidden="true" />
        <p className="text-sm text-slate-500 font-sans">جاري تحميل لوحة التحكم الفنية والملفات الطبية...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 text-right font-sans relative" dir="rtl">

      {/* Toast container */}
      <div
        className="fixed top-4 left-1/2 -translate-x-1/2 z-[100] flex flex-col gap-2 w-full max-w-sm px-4"
        role="region"
        aria-live="assertive"
        aria-label="إشعارات النظام"
      >
        {toasts.map(t => (
          <div
            key={t.id}
            className={`rounded-2xl px-4 py-3 shadow-lg text-xs font-bold border flex items-center gap-2 animate-fade-in ${
              t.kind === "success"
                ? "bg-emerald-50 border-emerald-200 text-emerald-700"
                : "bg-rose-50 border-rose-200 text-rose-700"
            }`}
          >
            {t.kind === "success" ? <CheckCircle className="w-4 h-4 shrink-0" aria-hidden="true" /> : <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />}
            <span>{t.text}</span>
          </div>
        ))}
      </div>

      <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-xs space-y-4">
        {user.verificationStatus !== "approved" && (
          <p role="status" className="text-xs leading-relaxed text-amber-800 bg-amber-50 border border-amber-100 rounded-xl p-3">
            {user.verificationStatus === "rejected"
              ? "تم رفض اعتماد حسابك. راجع سبب الرفض أدناه أو حدّث مستنداتك. لن تتمكن من الوصول إلى بيانات المرضى."
              : user.verificationStatus === "suspended"
                ? "حسابك الطبي معلّق مؤقتاً. تواصل مع الإدارة لإعادة التفعيل. لن تتمكن من الوصول إلى بيانات المرضى."
                : "اعتماد الإدارة مطلوب قبل الوصول إلى بيانات المرضى أو المحادثات أو المكالمات. يمكنك متابعة حالة التحقق وتحديث بيانات ملفك فقط."}
          </p>
        )}
        <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-3">
          <div>
            <h3 className="font-extrabold text-slate-800 text-sm flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-blue-600" />
              التحقق المهني للطبيب
            </h3>
            <p className="text-[11px] text-slate-400 mt-1">أدخل بيانات الترخيص وارفع المستندات للمراجعة من فريق الإدارة.</p>
          </div>
          {verificationRequest && (
            <span className={`text-[10px] font-bold px-3 py-1 rounded-full border ${
              verificationRequest.status === "approved" ? "bg-emerald-50 text-emerald-700 border-emerald-100"
                : verificationRequest.status === "rejected" ? "bg-rose-50 text-rose-700 border-rose-100"
                : verificationRequest.status === "more_info" ? "bg-amber-50 text-amber-700 border-amber-100"
                : "bg-blue-50 text-blue-700 border-blue-100"
            }`}>
              {verificationRequest.status === "pending" ? "قيد الانتظار"
                : verificationRequest.status === "under_review" ? "قيد المراجعة"
                : verificationRequest.status === "approved" ? "تم الاعتماد"
                : verificationRequest.status === "rejected" ? "مرفوض"
                : "مطلوب معلومات إضافية"}
            </span>
          )}
        </div>

        {user.verificationStatus !== "approved" &&
          (!verificationRequest || verificationRequest.status === "more_info" || verificationRequest.status === "rejected") && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-bold text-slate-600 mb-1.5">رقم الترخيص المهني *</label>
              <input value={verificationLicense} onChange={(event) => setVerificationLicense(event.target.value)} className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-xs" placeholder="رقم الترخيص" />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-slate-600 mb-1.5">سنوات الخبرة</label>
              <input type="number" min="0" value={verificationYears} onChange={(event) => setVerificationYears(event.target.value)} className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-xs" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-[11px] font-bold text-slate-600 mb-1.5">نبذة مهنية ومؤهلات *</label>
              <textarea value={verificationInfo} onChange={(event) => setVerificationInfo(event.target.value)} className="w-full min-h-24 border border-slate-200 rounded-xl px-3 py-2.5 text-xs resize-y" placeholder="الدرجة العلمية، جهة العمل، خبرات التخصص..." />
            </div>
            <div className="md:col-span-2">
              <label className="block text-[11px] font-bold text-slate-600 mb-1.5">مستندات التحقق (PDF أو JPG أو PNG) *</label>
              <input type="file" multiple accept=".pdf,image/jpeg,image/png" onChange={handleVerificationDocuments} className="w-full border border-slate-200 rounded-xl px-3 py-2 text-xs" />
              {verificationDocuments.length > 0 && (
                <p className="text-[10px] text-emerald-600 mt-2">تم تجهيز {verificationDocuments.length} مستند للإرسال.</p>
              )}
            </div>
          </div>
        )}

        {verificationRequest?.rejectionReason && (
          <p className="text-xs text-rose-700 bg-rose-50 border border-rose-100 rounded-xl p-3">سبب الرفض: {verificationRequest.rejectionReason}</p>
        )}
        {verificationRequest?.reviewerNote && (
          <p className="text-xs text-amber-700 bg-amber-50 border border-amber-100 rounded-xl p-3">ملاحظة المراجع: {verificationRequest.reviewerNote}</p>
        )}
        {verificationMessage && <p className="text-xs text-slate-600 bg-slate-50 border border-slate-100 rounded-xl p-3">{verificationMessage}</p>}
        {user.verificationStatus !== "approved" &&
          (!verificationRequest || verificationRequest.status === "more_info" || verificationRequest.status === "rejected") && (
          <button
            onClick={submitVerification}
            disabled={verificationSubmitting}
            className="px-4 py-2.5 bg-blue-600 text-white rounded-xl text-xs font-bold disabled:opacity-50"
          >
            {verificationSubmitting ? "جارٍ الإرسال..." : verificationRequest?.status === "more_info" ? "إعادة إرسال الطلب" : "إرسال طلب التحقق"}
          </button>
        )}
      </div>

      {user.verificationStatus === "approved" && (
      <>
      {/* Top Welcome Title block - Bento Style Banner */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 relative overflow-hidden flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xs">
        <div className="absolute top-0 left-0 w-2.5 h-full bg-blue-600" aria-hidden="true" />
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <span className="p-1 px-3 bg-blue-50 border border-blue-100 text-blue-600 rounded-full text-xs font-extrabold">بوابة الأطباء المعتمدة</span>
            <span className="text-[10px] text-slate-400 font-mono">Clinical Verification Panel v3.5</span>
          </div>
          <h2 className="text-xl font-black text-slate-800 mt-2">لوحة تحكم الطبيب المعالج والتحليلات الإحصائية</h2>
          <p className="text-sm text-slate-500 mt-1">مرحباً بك دكتور: <b className="text-slate-800">{user.name}</b> • {user.specialty} • تجد أدناه تحليلات المرضى والإجازات الطبية للأشعة.</p>
        <DoctorNotificationBell
          unreadCount={unreadCount}
          showPanel={showNotificationPanel}
          setShowPanel={setShowNotificationPanel}
          onNotificationSelect={() => setShowNotificationPanel(false)}
        /></div>

        {/* Last updated + manual refresh */}
        <div className="flex flex-col items-center sm:items-end gap-2 shrink-0">
          <div className="flex items-center gap-1.5 text-[11px] text-slate-400 font-mono" aria-live="polite">
            <Clock className="w-3.5 h-3.5" aria-hidden="true" />
            <span>
              {lastUpdated ? `آخر تحديث: ${formatLastUpdated(lastUpdated)}` : "لم يتم التحديث بعد"}
            </span>
          </div>
          <button
            onClick={() => fetchDashboardData(true)}
            disabled={refreshing}
            aria-label="تحديث بيانات لوحة التحكم الآن"
            className="flex items-center gap-1.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-600 px-3 py-1.5 rounded-xl text-[11px] font-bold transition-colors disabled:opacity-50 cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? "animate-spin" : ""}`} aria-hidden="true" />
            <span>{refreshing ? "جاري التحديث..." : "تحديث الآن"}</span>
          </button>
        </div>
      </div>

      {error && (
        <div className="p-4 bg-rose-50 border border-rose-100 rounded-2xl text-rose-600 text-sm font-bold" role="alert">
          ⚠️ {error}
        </div>
      )}

      {/* STATS METRIC GRID CARDS - Clean Rounded-3xl Tiles */}
      {stats && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white border border-slate-200/80 rounded-3xl p-5 shadow-xs flex items-center justify-between transition-transform hover:scale-[1.01]">
            <div>
              <span className="text-slate-500 text-xs font-bold">إجمالي الحالات المسجلة</span>
              <strong className="text-3xl font-black font-mono text-slate-800 block mt-1">{stats.totalPatients}</strong>
            </div>
            <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl border border-blue-100/40">
              <Users className="w-6 h-6" aria-hidden="true" />
            </div>
          </div>

          <div className="bg-white border border-slate-200/80 rounded-3xl p-5 shadow-xs flex items-center justify-between transition-transform hover:scale-[1.01]">
            <div>
              <span className="text-slate-500 text-xs font-bold">إجمالي الفحوصات الطبية</span>
              <strong className="text-3xl font-black font-mono text-teal-600 block mt-1">{stats.totalScans}</strong>
            </div>
            <div className="p-3 bg-teal-50 text-teal-600 rounded-2xl border border-teal-100/40">
              <Layers className="w-6 h-6" aria-hidden="true" />
            </div>
          </div>

          <div className="bg-white border border-slate-200/80 rounded-3xl p-5 shadow-xs flex items-center justify-between transition-transform hover:scale-[1.01]">
            <div>
              <span className="text-slate-500 text-xs font-bold">الحالات الحرجة والخطرة</span>
              <strong className="text-3xl font-black font-mono text-rose-600 block mt-1 animate-pulse">{stats.criticalCases}</strong>
            </div>
            <div className="p-3 bg-rose-50 text-rose-600 rounded-2xl border border-rose-100/40">
              <AlertCircle className="w-6 h-6" aria-hidden="true" />
            </div>
          </div>

          <div className="bg-white border border-slate-200/80 rounded-3xl p-5 shadow-xs flex items-center justify-between transition-transform hover:scale-[1.01]">
            <div>
              <span className="text-slate-500 text-xs font-bold">التقارير الطبية المنتهية</span>
              <strong className="text-3xl font-black font-mono text-violet-600 block mt-1">{stats.completedReports}</strong>
            </div>
            <div className="p-3 bg-violet-50 text-violet-600 rounded-2xl border border-violet-100/40">
              <FileText className="w-6 h-6" aria-hidden="true" />
            </div>
          </div>
        </div>
      )}

      {/* CHARTS GRAPH DATA PANEL */}
      {stats && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Weekly Scanning Load bar chart */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs space-y-4">
            <h3 className="text-xs font-extrabold text-slate-500 flex items-center gap-1.5 uppercase tracking-wide">
              <TrendingUp className="w-4 h-4 text-blue-500" aria-hidden="true" />
              <span>معدل الفحص اليومي للرئتين والقلب</span>
            </h3>
            <div className="h-60">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={stats.weeklyScans} margin={{ top: 10, right: 0, left: -25, bottom: 0 }}>
                  <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} tickLine={false} />
                  <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
                  <Tooltip contentStyle={{ backgroundColor: "#ffffff", borderColor: "#e2e8f0", fontSize: 11, borderRadius: 12 }} />
                  <Bar dataKey="count" fill="#2563eb" radius={[6, 6, 0, 0]} barSize={25} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Pie chart scan types distribution */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs space-y-4">
            <h3 className="text-xs font-extrabold text-slate-500 flex items-center gap-1.5 uppercase tracking-wide">
              <Brain className="w-4 h-4 text-violet-500" aria-hidden="true" />
              <span>نوع الأشعة الطبية المرفوعة</span>
            </h3>
            <div className="h-60 flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={stats.scansByType}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={80}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {stats.scansByType.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ backgroundColor: "#ffffff", borderColor: "#e2e8f0", fontSize: 11, borderRadius: 12 }} />
                  <Legend verticalAlign="bottom" height={36} iconSize={10} iconType="circle" wrapperStyle={{ fontSize: 10, color: "#475569" }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Severity status distribution */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs space-y-4">
            <h3 className="text-xs font-extrabold text-slate-500 flex items-center gap-1.5 uppercase tracking-wide">
              <AlertCircle className="w-4 h-4 text-rose-500" aria-hidden="true" />
              <span>توزيع مستوى خطورة الحالات</span>
            </h3>
            <div className="h-60">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={stats.severityDistribution}
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    dataKey="value"
                    labelLine={false}
                  >
                    {stats.severityDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[(index + 2) % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ backgroundColor: "#ffffff", borderColor: "#e2e8f0", fontSize: 11, borderRadius: 12 }} />
                  <Legend verticalAlign="bottom" height={36} iconSize={10} iconType="circle" wrapperStyle={{ fontSize: 10, color: "#475569" }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

        </div>
      )}

      {/* CLINICAL SCANS DATA TABLE */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-3 border-b border-slate-100">
          <div>
            <h3 className="font-extrabold text-slate-800 text-sm">السجل الطبي للأشعة والتشخيصات</h3>
            <p className="text-[10px] text-slate-400 mt-1">اختر مريضاً لعرض كل فحوصاته السابقة والحالية.</p>
          </div>

          <div className="flex flex-col sm:flex-row gap-2 w-full md:w-auto">
            <select
              value={selectedPatientId}
              onChange={(event) => setSelectedPatientId(event.target.value)}
              aria-label="اختيار المريض لعرض السجل"
              className="bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            >
              <option value="">كل المرضى</option>
              {patients.map((patient) => (
                <option key={patient.id} value={patient.id}>{patient.name}</option>
              ))}
            </select>
            <div className="flex items-center gap-2 w-full md:w-auto">
              {selectedPatientId && (
                <button
                  onClick={() => setShowPatientRecord((prev) => !prev)}
                  className={`flex items-center gap-2 px-4 py-2 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl text-xs font-bold text-slate-600 transition-colors cursor-pointer ${showPatientRecord ? "bg-emerald-50 text-emerald-600 border-emerald-200" : ""}`}
                  aria-label={showPatientRecord ? "إخفاء سجل المريض" : "عرض سجل المريض"}
                >
                  <svg
                    className="w-4 h-4"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden={showPatientRecord ? "true" : "false"}
                  >
                    {showPatientRecord ? (
                      <path d="M8 4h12a2 2 0 012 2v12a2 2 0 01-2 2H6a2 2 0 01-2-2V6a2 2 0 012-2zm7.5-1.5c-.83 0-1.5.67-1.5 1.5v6c0 .83.67 1.5 1.5 1.5h5c.83 0 1.5-.67 1.5-1.5v-6c0-.83-.67-1.5-1.5-1.5h-5zM12 3V1h2v2h2v14h-2v1h-2v2H12V3h2V3H12v2zm0 0z" />
                    ) : (
                      <path d="M6 2h12a2 2 0 002-2V2a2 2 0 00-2-2H6a2 2 0 00-2 2v14a2 2 0 002 2h12a2 2 0 002-2V2a2 2 0 00-2-2H6z" />
                    )}
                  </svg>
                  <span>{showPatientRecord ? "إخفاء سجل المريض" : "عرض سجل المريض"}</span>
                </button>
              )}
            </div>
            {/* Debounced search box */}
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute top-1/2 -translate-y-1/2 right-3" aria-hidden="true" />
              <input
                type="search"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="بحث باسم المريض أو نوع الأشعة أو التشخيص..."
                aria-label="بحث في سجلات الفحوصات"
                className="bg-slate-50 border border-slate-200 rounded-xl py-2 pr-9 pl-3 text-xs text-slate-700 w-full sm:w-64 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              />
            </div>

            {/* Severity filter */}
            <select
              value={severityFilter}
              onChange={(e) => setSeverityFilter(e.target.value as Severity | "ALL")}
              aria-label="فلترة حسب مستوى الخطورة"
              className="bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            >
              <option value="ALL">كل المستويات</option>
              <option value={Severity.CRITICAL}>حرِج</option>
              <option value={Severity.MODERATE}>متوسط</option>
              <option value={Severity.MILD}>خفيف</option>
              <option value={Severity.NORMAL}>سليم</option>
            </select>
          </div>
        </div>

        {filteredScans.length === 0 ? (
          <p className="text-slate-400 font-medium text-xs text-center py-8">
            {scans.length === 0 ? "لا توجد سجلات أشعة متوفرة للفحص حالياً." : "لا توجد نتائج مطابقة لبحثك."}
          </p>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full text-right text-xs">
                <thead className="bg-slate-50 text-slate-500 uppercase text-[10px] font-bold border-b border-slate-100">
                  <tr>
                    <th scope="col" className="p-4 rounded-r-2xl">اسم المريض</th>
                    <th scope="col" className="p-4">النوع</th>
                    <th scope="col" className="p-4">الأشعة</th>
                    <th scope="col" className="p-4">التشخيص الحالي</th>
                    <th scope="col" className="p-4">الخطورة</th>
                    <th scope="col" className="p-4">تاريخ الفحص</th>
                    <th scope="col" className="p-4 rounded-l-2xl text-center">إجراءات</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {visibleScans.map((scan) => {
                    const currentDiagnosis = getCurrentDiagnosis(scan);
                    return (
                    <tr key={scan.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="p-4 font-extrabold text-slate-800">{scan.patientName}</td>
                      <td className="p-4 text-slate-500">
                        {scan.patientAge ? `${scan.patientAge} عاماً` : "العمر غير محدد"} / {scan.patientGender || "غير محدد"}
                      </td>
                      <td className="p-4">
                        <span className="bg-slate-100 p-1 px-2.5 rounded-lg border border-slate-250/70 font-mono text-slate-700 text-[11px] font-semibold">{scan.scanType}</span>
                      </td>
                      <td className="p-4 text-slate-700 font-medium max-w-[200px] truncate animate-fade-in" title={currentDiagnosis?.diagnosis}>
                        {currentDiagnosis?.diagnosis || "برجاء صياغة التشخيص"}
                      </td>
                      <td className="p-4">
                        <span className={`inline-block px-3 py-0.5 rounded-full text-[10px] font-bold ${
                          currentDiagnosis?.severity === Severity.CRITICAL
                            ? "bg-rose-50 text-rose-600 border border-rose-100 animate-pulse"
                            : currentDiagnosis?.severity === Severity.MODERATE
                            ? "bg-amber-50 text-amber-700 border border-amber-100"
                            : currentDiagnosis?.severity === Severity.MILD
                            ? "bg-blue-50 text-blue-600 border border-blue-100"
                            : "bg-emerald-50 text-emerald-600 border border-emerald-100"
                        }`}>
                          {currentDiagnosis?.severity === Severity.CRITICAL ? "حرِج (Critical)" : currentDiagnosis?.severity === Severity.MODERATE ? "متوسط" : currentDiagnosis?.severity === Severity.MILD ? "خفيف" : "سليم (Normal)"}
                        </span>
                      </td>
                      <td className="p-4 text-slate-400 font-mono">
                        {new Date(scan.uploadedAt).toLocaleString("ar-EG", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" })}
                      </td>
                      <td className="p-4 text-center flex items-center justify-center gap-2">
                        <button
                          onClick={() => handleOpenEditModal(scan)}
                          className="p-2 bg-blue-50 hover:bg-blue-100 text-blue-600 border border-blue-200/40 rounded-xl cursor-pointer transition-all hover:scale-105"
                          aria-label={`مراجعة وتعديل تقرير المريض ${scan.patientName}`}
                          title="مراجعة وتعديل التقرير"
                        >
                          <Edit className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                        <button
                          onClick={() => requestDeleteScan(scan.id)}
                          className="p-2 bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200/40 rounded-xl cursor-pointer transition-all hover:scale-105"
                          aria-label={`حذف السجل الطبي للمريض ${scan.patientName}`}
                          title="حذف السجل الطبي"
                        >
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </td>
                    </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Load more (keeps large tables fast to render) */}
            {visibleScansCount < filteredScans.length && (
              <div className="flex justify-center pt-2">
                <button
                  onClick={() => setVisibleScansCount(c => c + SCANS_PAGE_SIZE)}
                  className="flex items-center gap-1.5 text-xs font-bold text-blue-600 bg-blue-50 hover:bg-blue-100 border border-blue-100 rounded-xl px-4 py-2 transition-colors cursor-pointer"
                >
                  <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>عرض المزيد ({filteredScans.length - visibleScansCount} متبقي)</span>
                </button>
              </div>
            )}
          </>
        )}
      </div>


      {/* DELETE CONFIRMATION MODAL (replaces window.confirm) */}
      {pendingDeleteId && (
        <div
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-md flex items-center justify-center p-4 z-50 text-right font-sans"
          dir="rtl"
          role="alertdialog"
          aria-modal="true"
          aria-labelledby="delete-dialog-title"
        >
          <div className="bg-white border border-slate-200 w-full max-w-sm rounded-3xl shadow-2xl p-6 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 bg-rose-50 border border-rose-100 rounded-xl flex items-center justify-center text-rose-600">
                <AlertCircle className="w-4.5 h-4.5" aria-hidden="true" />
              </div>
              <h4 id="delete-dialog-title" className="font-extrabold text-slate-800 text-sm">تأكيد حذف السجل الطبي</h4>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              هل أنت متأكد من رغبتك في حذف هذا الملف الطبي وسجلاته بصفة نهائية؟ لا يمكن التراجع عن هذا الإجراء.
            </p>
            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                onClick={cancelDeleteScan}
                disabled={deleteLoading}
                className="py-2.5 px-4 bg-slate-100 hover:bg-slate-200/85 border border-slate-200 text-slate-600 text-xs font-bold rounded-xl cursor-pointer transition-colors disabled:opacity-50"
              >
                إلغاء
              </button>
              <button
                onClick={confirmDeleteScan}
                disabled={deleteLoading}
                className="py-2.5 px-4 bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold rounded-xl cursor-pointer transition-colors disabled:opacity-60 flex items-center gap-1.5"
              >
                <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{deleteLoading ? "جاري الحذف..." : "تأكيد الحذف"}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* EDIT MODAL DIALOG DRAW-OUT BACKDROP */}
      {editingScan && (
        <div
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-md flex items-center justify-center p-4 z-50 text-right font-sans overflow-y-auto"
          dir="rtl"
          role="dialog"
          aria-modal="true"
          aria-labelledby="edit-dialog-title"
        >
          <div className="bg-white border border-slate-200 w-full max-w-3xl rounded-3xl shadow-2xl overflow-hidden my-8 max-h-[90vh] flex flex-col">

            {/* Modal head */}
            <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 bg-blue-50 border border-blue-100 rounded-xl flex items-center justify-center text-blue-600">
                  <Sparkles className="w-4.5 h-4.5 animate-pulse" aria-hidden="true" />
                </div>
                <div>
                  <h4 id="edit-dialog-title" className="font-extrabold text-slate-850 text-sm">محرر التقييم الطبي المستقل للطبيب</h4>
                  <p className="text-[10px] text-slate-400 font-bold">مراجعة يدوية للمريض: {editingScan.patientName} (أشعة {editingScan.scanType})</p>
                </div>
              </div>
              <button
                onClick={handleCloseEditModal}
                aria-label="إغلاق نافذة التعديل"
                className="p-2 text-slate-400 hover:text-slate-800 bg-slate-100/50 border border-slate-200 rounded-xl transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Modal form */}
            <form onSubmit={handleSaveDiagnosis} className="p-6 space-y-4 overflow-y-auto flex-1 text-xs">

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                {/* Main diagnosis name text */}
                <div className="space-y-1">
                  <label htmlFor="diagnosis-input" className="block font-bold text-slate-500">اسم التشخيص الطبي المعتمد:</label>
                  <input
                    id="diagnosis-input"
                    type="text"
                    required
                    value={editDiagnosis}
                    onChange={(e) => setEditDiagnosis(e.target.value)}
                    placeholder="مثال: التهاب رئوي حاد بالفص الأيمن"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 text-right text-xs"
                  />
                </div>

                {/* Specialty required */}
                <div className="space-y-1">
                  <label htmlFor="specialty-input" className="block font-bold text-slate-500">التخصص الطبي الأنسب الموصى به:</label>
                  <input
                    id="specialty-input"
                    type="text"
                    required
                    value={editRecommendedSpecialty}
                    onChange={(e) => setEditRecommendedSpecialty(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 text-right text-xs"
                  />
                </div>

              </div>

              {/* Gauges of confidence and normal percentage */}
              <div className="grid grid-cols-3 gap-3">
                <div className="space-y-1">
                  <label htmlFor="confidence-input" className="block font-bold text-slate-500">أرقام الثقة بالتشخيص (%):</label>
                  <input
                    id="confidence-input"
                    type="number"
                    min="10"
                    max="100"
                    required
                    value={editConfidence}
                    onChange={(e) => setEditConfidence(Number(e.target.value))}
                    aria-invalid={!!confidenceWarning}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 text-center font-mono text-xs"
                  />
                </div>
                <div className="space-y-1">
                  <label htmlFor="normal-confidence-input" className="block font-bold text-slate-500">درجة سلامة الأنسجة (%):</label>
                  <input
                    id="normal-confidence-input"
                    type="number"
                    min="0"
                    max="100"
                    required
                    value={editNormalConfidence}
                    onChange={(e) => setEditNormalConfidence(Number(e.target.value))}
                    aria-invalid={!!confidenceWarning}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 text-center font-mono text-xs"
                  />
                </div>
                <div className="space-y-1">
                  <label htmlFor="severity-select" className="block font-bold text-slate-500">تصنيف خطورة الحالة:</label>
                  <select
                    id="severity-select"
                    value={editSeverity}
                    onChange={(e) => setEditSeverity(e.target.value as Severity)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-850 text-right text-xs"
                  >
                    <option value={Severity.NORMAL}>سليم عادي (Normal)</option>
                    <option value={Severity.MILD}>خفيف الاستقرار (Mild)</option>
                    <option value={Severity.MODERATE}>متوسط الخطورة (Moderate)</option>
                    <option value={Severity.CRITICAL}>حالة حرجة عاجلة (Critical)</option>
                  </select>
                </div>
              </div>

              {confidenceWarning && (
                <div className="p-3 bg-amber-50 border border-amber-100 rounded-xl text-amber-700 text-[11px] font-bold flex items-center gap-2" role="alert">
                  <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{confidenceWarning}</span>
                </div>
              )}

              {/* Comprehensive descriptive Arabic Report */}
              <div className="space-y-1">
                <label htmlFor="report-textarea" className="block font-bold text-slate-500">التقرير الوصفي الإشعاعي (Clinical Paragraph):</label>
                <textarea
                  id="report-textarea"
                  rows={4}
                  required
                  value={editReportArabic}
                  onChange={(e) => setEditReportArabic(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 text-right leading-relaxed text-xs font-sans"
                />
              </div>

              {/* Findings & recommendations lines */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label htmlFor="findings-textarea" className="block font-bold text-slate-500">الملاحظات الطبية الفرعية (سطر لكل ملاحظة):</label>
                  <textarea
                    id="findings-textarea"
                    rows={4}
                    value={editFindings}
                    onChange={(e) => setEditFindings(e.target.value)}
                    placeholder="ملاحظة أولى&#10;ملاحظة ثانية"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 text-right text-xs leading-relaxed"
                  />
                </div>
                <div className="space-y-1">
                  <label htmlFor="recommendations-textarea" className="block font-bold text-slate-500">التوصيات الوقائية والعلاجية لسلامة المريض:</label>
                  <textarea
                    id="recommendations-textarea"
                    rows={4}
                    value={editRecommendations}
                    onChange={(e) => setEditRecommendations(e.target.value)}
                    placeholder="توصية علاجية أولى&#10;توصية علاجية ثانية"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 text-right text-xs leading-relaxed"
                  />
                </div>
              </div>

              {/* Actions footer */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-2 bg-white">
                <button
                  type="button"
                  onClick={handleCloseEditModal}
                  className="py-2.5 px-4 bg-slate-100 hover:bg-slate-200/85 border border-slate-200 text-slate-600 text-xs font-bold rounded-xl cursor-pointer transition-colors"
                >
                  إلغاء التعديل
                </button>
                <button
                  type="submit"
                  disabled={saveLoading || !!confidenceWarning}
                  className="py-2.5 px-5 bg-gradient-to-r from-blue-600 to-sky-600 hover:from-blue-700 hover:to-sky-700 text-white font-extrabold text-xs rounded-xl shadow-xs flex items-center gap-1.5 cursor-pointer disabled:opacity-55"
                >
                  <Save className="w-4 h-4" aria-hidden="true" />
                  <span>{saveLoading ? "جاري الحفظ للتاريخ سحابياً..." : "حفظ والمصادقة على التقرير الطبي"}</span>
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

      {/* FLOATING MESSENGER-STYLE CHAT WIDGET */}
      <ChatWidget doctorId={user.id} doctorName={user.name} patients={patients} />
      </>
      )}

    </div>
  );
}
````

## File: graduation-project-main/src/components/DoctorNotificationBell.tsx
````typescript
import React from "react";
import { Bell, X, Clock, Shield, Brain } from "lucide-react";

interface Notification {
  id: string;
  title: string;
  message: string;
  type: "upload" | "lab-results" | "examination" | "patient-response" | "general";
  read: boolean;
  createdAt: string;
}

interface DoctorNotificationBellProps {
  unreadCount: number;
  showPanel: boolean;
  setShowPanel: (v: boolean) => void;
  onNotificationSelect?: (notification: Notification) => void;
  notifications?: Notification[];
}

export function DoctorNotificationBell({ unreadCount, showPanel, setShowPanel, onNotificationSelect, notifications = [] }: DoctorNotificationBellProps) {
  return (
    <div className="relative flex items-center gap-2">
      <button
        onClick={(e) => {
          e.stopPropagation();
          setShowPanel(!showPanel);
        }}
        className="flex items-center justify-center gap-2 rounded-full px-3 py-1.5 text-sm font-medium transition-all cursor-pointer hover:bg-slate-100 hover:text-slate-800 relative z-10"
        aria-label="الإشعارات"
      >
        <Bell className="w-4 h-4" aria-hidden="true" />
        <span className="relative">
          {unreadCount > 0 && (
            <span
              className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border-2 border-white bg-blue-500 animate-pulse"
              title="Uploads/new scans"
            />
          )}
          {unreadCount > 0 && (
            <span
              className="absolute -top-1.5 -right-1.5 w-3 h-3 rounded-full border-2 border-white bg-red-500 animate-pulse"
              title="Important medical reviews"
            />
          )}
        </span>
      </button>

      {showPanel && (
        <div
          className="absolute right-0 mt-2 w-80 rounded-2xl bg-white shadow-2xl border border-slate-200 z-20 animate-fade-in"
          dir="rtl"
        >
          <div className="p-4 border-b border-slate-100">
            <h4 className="font-extrabold text-slate-800 text-sm">الإشعارات</h4>
            <button
              onClick={() => setShowPanel(false)}
              className="ml-auto text-slate-400 hover:text-slate-800 text-xs font-bold transition-pointer"
              aria-label="إغلاق الإشعارات"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>

          {unreadCount === 0 ? (
            <div className="p-6 text-center text-slate-400">
              <Bell className="w-8 h-8 mx-auto mb-2" aria-hidden="true" />
              <p>لا توجد إشعارات جديدة</p>
            </div>
          ) : (
            <div className="p-2">
              <span className="text-[10px] text-slate-500">لديك {unreadCount} إشعار جديد</span>
            </div>
          )}

          <div className="pt-3 flex justify-between">
            <button
              onClick={() => setShowPanel(false)}
              className="text-[10px] text-slate-400 hover:underline"
            >
              إغلاق
            </button>
          </div>

          <div className="h-64 overflow-y-auto space-y-2">
            {/* Group by type */}
            {["upload", "lab-results", "examination", "patient-response"].map((type) => {
              const typeNotifications = notifications.filter(
                (n) => n.type === type && !n.read
              );

              if (typeNotifications.length === 0) return null;

              const typeLabels: Record<string, string> = {
                upload: "فحوصات جديدة",
                "lab-results": "نتائج مخبرية",
                examination: "طلبات فحص",
                "patient-response": "ردود المرضى",
              } as const;

              const typeColors: Record<string, string> = {
                upload: "bg-blue-500",
                "lab-results": "bg-teal-500",
                examination: "bg-purple-500",
                "patient-response": "bg-green-500",
              } as const;

              return (
                <div
                  key={type}
                  className={`px-2 py-1.5 border-l-4 ${typeColors[type]} border-slate-100 last:border-0 hover:bg-slate-50 transition-colors cursor-pointer`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className={`text-xs font-medium ${typeColors[type]}`}>
                      {typeLabels[type]}
                    </span>
                    <span className="text-xs">
                      {typeNotifications.length}
                    </span>
                  </div>

                  {typeNotifications.slice(0, 3).map((notif) => (
                    <div
                      key={notif.id}
                      className="px-2 py-1 border-b border-slate-100 last:border-0 hover:bg-slate-50 transition-colors cursor-pointer"
                      onClick={() => onNotificationSelect?.(notif)}
                    >
                      <div className="flex items-center gap-2 text-sm">
                        <span
                          className={`w-2 h-2 rounded-full ${typeColors[type]}`}
                        ></span>
                        <span className="truncate max-w-xs">{notif.title}</span>
                      </div>
                      <div className="text-[10px] text-slate-400">
                        {notif.message.substring(0, 50)}${notif.message.length > 50 ? "..." : ""}
                      </div>
                    </div>
                  ))}

                  {typeNotifications.length > 3 && (
                    <div className="p-1 text-[10px] text-slate-400">
                      +{typeNotifications.length - 3} إشعار آخر
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
````

## File: graduation-project-main/src/components/LiveCallModal.tsx
````typescript
import React from "react";
import { Phone, PhoneOff, Video, Mic, MicOff, VideoOff, User as UserIcon } from "lucide-react";
import type { CallStatus, CallType, IncomingCallInfo } from "../hooks/useLiveCall";

interface LiveCallModalProps {
  status: CallStatus;
  callType: CallType;
  remoteName: string;
  incomingCall: IncomingCallInfo | null;
  muted: boolean;
  cameraOff: boolean;
  errorMsg: string | null;
  localVideoRef: React.RefObject<HTMLVideoElement | null>;
  remoteVideoRef: React.RefObject<HTMLVideoElement | null>;
  remoteAudioRef: React.RefObject<HTMLAudioElement | null>;
  onAccept: () => void;
  onReject: () => void;
  onEnd: () => void;
  onToggleMute: () => void;
  onToggleCamera: () => void;
}

export default function LiveCallModal({
  status,
  callType,
  remoteName,
  incomingCall,
  muted,
  cameraOff,
  errorMsg,
  localVideoRef,
  remoteVideoRef,
  remoteAudioRef,
  onAccept,
  onReject,
  onEnd,
  onToggleMute,
  onToggleCamera
}: LiveCallModalProps) {
  if (status === "idle") return null;

  const displayName = incomingCall?.fromName || remoteName;
  const displayType = incomingCall?.callType || callType;

  return (
    <div className="fixed inset-0 z-[100] bg-[#0B1B2B] flex flex-col items-center justify-between p-6" dir="rtl">
      {/* remote video fills the background for video calls */}
      {displayType === "video" && (
        <video ref={remoteVideoRef} autoPlay playsInline className="absolute inset-0 w-full h-full object-cover" />
      )}
      <audio ref={remoteAudioRef} autoPlay />

      <div className="relative z-10 flex flex-col items-center gap-3 pt-10">
        <div className="w-24 h-24 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white">
          <UserIcon className="w-10 h-10" />
        </div>
        <h2 className="text-white text-xl font-extrabold">{displayName}</h2>
        <p className="text-white/60 text-sm">
          {status === "incoming" && `مكالمة ${displayType === "video" ? "فيديو" : "صوتية"} واردة...`}
          {status === "outgoing" && "جاري الاتصال..."}
          {status === "connecting" && "جاري الربط..."}
          {status === "active" && "المكالمة جارية"}
        </p>
        {errorMsg && <p className="text-rose-400 text-xs font-bold bg-rose-500/10 px-3 py-1.5 rounded-full">{errorMsg}</p>}
      </div>

      {/* local video preview (corner, video calls only) */}
      {displayType === "video" && (status === "active" || status === "connecting" || status === "outgoing") && (
        <video
          ref={localVideoRef}
          autoPlay
          playsInline
          muted
          className="absolute bottom-28 left-6 w-28 h-40 sm:w-36 sm:h-48 object-cover rounded-2xl border-2 border-white/20 shadow-lg z-10"
        />
      )}

      {/* controls */}
      <div className="relative z-10 flex items-center gap-4 pb-6">
        {status === "incoming" ? (
          <>
            <button
              onClick={onReject}
              className="w-16 h-16 rounded-full bg-rose-600 hover:bg-rose-700 text-white flex items-center justify-center shadow-lg"
              aria-label="رفض المكالمة"
            >
              <PhoneOff className="w-6 h-6" />
            </button>
            <button
              onClick={onAccept}
              className="w-16 h-16 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white flex items-center justify-center shadow-lg animate-pulse"
              aria-label="قبول المكالمة"
            >
              {displayType === "video" ? <Video className="w-6 h-6" /> : <Phone className="w-6 h-6" />}
            </button>
          </>
        ) : (
          <>
            <button
              onClick={onToggleMute}
              className={`w-14 h-14 rounded-full flex items-center justify-center border ${
                muted ? "bg-white text-[#0B1B2B] border-white" : "bg-white/10 text-white border-white/20"
              }`}
              aria-label={muted ? "إلغاء كتم الصوت" : "كتم الصوت"}
            >
              {muted ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
            </button>

            {displayType === "video" && (
              <button
                onClick={onToggleCamera}
                className={`w-14 h-14 rounded-full flex items-center justify-center border ${
                  cameraOff ? "bg-white text-[#0B1B2B] border-white" : "bg-white/10 text-white border-white/20"
                }`}
                aria-label={cameraOff ? "تشغيل الكاميرا" : "إيقاف الكاميرا"}
              >
                {cameraOff ? <VideoOff className="w-5 h-5" /> : <Video className="w-5 h-5" />}
              </button>
            )}

            <button
              onClick={onEnd}
              className="w-16 h-16 rounded-full bg-rose-600 hover:bg-rose-700 text-white flex items-center justify-center shadow-lg"
              aria-label="إنهاء المكالمة"
            >
              <PhoneOff className="w-6 h-6" />
            </button>
          </>
        )}
      </div>
    </div>
  );
}
````

## File: graduation-project-main/src/components/MedicalChatbotPanel.tsx
````typescript
import React, { useEffect, useRef, useState } from "react";
import { Bot, Send, Sparkles, ShieldCheck, User as UserIcon, AlertTriangle, HelpCircle, Upload, FileText, Image as ImageIcon } from "lucide-react";
import { DiagnosticResult, Severity } from "../types";

interface MedicalChatbotProps {
  activeScanResult?: DiagnosticResult | null;
  onUploadFile?: (file: File, kind: "image" | "document") => void;
}

interface ChatMessage {
  id: string;
  sender: "user" | "bot";
  text: string;
  timestamp: string;
}

const QUICK_QUESTIONS = [
  { icon: UserIcon, label: "من الطبيب البديل؟" },
  { icon: AlertTriangle, label: "هل حالتي خطيرة؟" },
  { icon: HelpCircle, label: "اشرح التشخيص بالتفصيل" }
];

export default function MedicalChatbotPanel({ activeScanResult, onUploadFile }: MedicalChatbotProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      sender: "bot",
      text: activeScanResult
        ? `مرحباً. يوجد تقييم أولي غير معتمد من طبيب يذكر: (${activeScanResult.diagnosis}) ومستوى الخطورة الذي قدّره النموذج: (${activeScanResult.severity === Severity.CRITICAL ? "حرج" : activeScanResult.severity === Severity.MODERATE ? "متوسط" : activeScanResult.severity === Severity.MILD ? "خفيف" : "سليم"}). هذا ليس تشخيصاً طبياً نهائياً. يمكنني شرح المصطلحات العامة، لكن راجع طبيباً مؤهلاً لتفسير نتيجتك.`
        : "مرحباً 👋 أنا مساعد معلومات صحية يعمل بالذكاء الاصطناعي، ولست طبيباً. أستطيع شرح المعلومات العامة، ولا أقدم تشخيصاً طبياً معتمداً.",
      timestamp: new Date().toISOString()
    }
  ]);
  const [draft, setDraft] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);
  const docInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const formatTime = (iso: string) =>
    new Date(iso).toLocaleTimeString("ar-EG", { hour: "2-digit", minute: "2-digit" });

  const sendMessage = async (event?: React.FormEvent, presetText?: string) => {
    event?.preventDefault();
    const value = (presetText ?? draft).trim();
    if (!value) return;

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: "user",
      text: value,
      timestamp: new Date().toISOString()
    };

    const nextMessages = [...messages, userMessage];
    setMessages(nextMessages);
    setDraft("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: nextMessages,
          activeScanResult
        })
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data?.error || "خدمة المساعد غير متاحة حالياً.");
      const botReply = data?.text || "عذراً، لم أتمكن من توليد رد مناسب حالياً.";
      setMessages((prev) => [
        ...prev,
        { id: `bot-${Date.now()}`, sender: "bot", text: botReply, timestamp: new Date().toISOString() }
      ]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          id: `bot-${Date.now()}`,
          sender: "bot",
          text: error instanceof Error ? error.message : "تعذر الاتصال بالخادم الآن. جرّب مرة أخرى بعد قليل.",
          timestamp: new Date().toISOString()
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFilePicked = (e: React.ChangeEvent<HTMLInputElement>, kind: "image" | "document") => {
    const file = e.target.files?.[0];
    if (!file) return;
    setMessages((prev) => [
      ...prev,
      {
        id: `user-file-${Date.now()}`,
        sender: "user",
        text: kind === "image" ? `📎 تم إرفاق صورة أشعة: ${file.name}` : `📎 تم إرفاق ملف تحليل: ${file.name}`,
        timestamp: new Date().toISOString()
      }
    ]);
    onUploadFile?.(file, kind);
    e.target.value = "";
  };

  return (
    <div className="flex h-full flex-col bg-[#0B1B2B] text-slate-100">
      {/* header */}
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#19C9B6]/15 text-[#2DD4BF]">
            <Bot className="h-4 w-4" />
          </div>
          <div>
            <p className="text-sm font-extrabold text-white">مستشار طبي ذكي — إرشادي فوري فائق</p>
            <p className="text-[10px] text-slate-400">متصل الآن</p>
          </div>
        </div>
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400">
          <ShieldCheck className="h-3.5 w-3.5" />
        </span>
      </div>

      {/* active report summary chip */}
      {activeScanResult && (
        <div className="mx-4 mt-3 flex items-start gap-2 rounded-2xl border border-[#19C9B6]/25 bg-[#0F2635] px-3.5 py-2.5">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#2DD4BF]" />
          <div>
            <p className="text-[11px] font-bold text-[#2DD4BF]">متصل بتقرير الأشعة النشط بذكاء كامل:</p>
            <p className="text-[11px] text-slate-300 mt-0.5">{activeScanResult.diagnosis}</p>
          </div>
        </div>
      )}

      {/* messages */}
      <div className="flex-1 space-y-3 overflow-y-auto p-4">
        {messages.map((message) => (
          <div key={message.id} className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}>
            <div
              className={`relative max-w-[92%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-line ${
                message.sender === "user"
                  ? "bg-[#19C9B6]/15 border border-[#19C9B6]/30 text-slate-100"
                  : "bg-[#122435] border border-white/5 text-slate-200"
              }`}
            >
              {message.sender === "bot" && <Sparkles className="absolute -top-2 left-3 h-4 w-4 text-[#2DD4BF]" />}
              {message.text}
              <p className="mt-2 text-[9px] text-slate-500">{formatTime(message.timestamp)}</p>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="rounded-2xl border border-white/5 bg-[#122435] px-3 py-2 text-sm text-slate-400">
              <span className="inline-flex items-center gap-2">
                <Sparkles className="h-3.5 w-3.5 animate-pulse text-[#2DD4BF]" />
                جارٍ تجهيز الرد...
              </span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* quick suggested questions */}
      <div className="px-4 pb-1">
        <p className="text-[10px] text-slate-500 mb-2">💡 انقر على أحد الأسئلة السريعة المقترحة لحالتك:</p>
        <div className="flex flex-wrap gap-2 justify-end">
          {QUICK_QUESTIONS.map(({ icon: Icon, label }) => (
            <button
              key={label}
              onClick={() => sendMessage(undefined, label)}
              disabled={isLoading}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#19C9B6]/40 bg-[#122435] px-3 py-1.5 text-[10px] font-bold text-[#2DD4BF] shadow-[0_0_10px_rgba(25,201,182,0.35)] hover:shadow-[0_0_16px_rgba(25,201,182,0.55)] hover:border-[#19C9B6]/70 transition-shadow disabled:opacity-40 disabled:shadow-none"
            >
              <Icon className="h-3 w-3" />
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* in-chat file upload */}
      <div className="mx-4 mt-3 rounded-2xl border border-dashed border-white/10 bg-[#0F2233] p-4 text-center">
        <div className="mx-auto mb-1 flex h-9 w-9 items-center justify-center rounded-full bg-[#19C9B6]/15 text-[#2DD4BF]">
          <Upload className="h-4 w-4" />
        </div>
        <p className="text-xs font-bold text-slate-200">إرفاق فحص طبي أو تحليل من جهازك</p>
        <p className="text-[10px] text-slate-500 mt-0.5">يتعرف النظام على النوع تلقائياً دون تحديد مسبق</p>
        <div className="mt-3 flex flex-col sm:flex-row gap-2">
          <button
            onClick={() => docInputRef.current?.click()}
            className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-[#122435] px-3 py-2 text-[11px] font-bold text-slate-300 hover:border-[#19C9B6]/40"
          >
            <FileText className="h-3.5 w-3.5" />
            رفع تحليل طبي (صورة / PDF / CSV / TXT)
          </button>
          <button
            onClick={() => imageInputRef.current?.click()}
            className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#19C9B6] px-3 py-2 text-[11px] font-bold text-[#062A26] hover:bg-[#2DD4BF]"
          >
            <ImageIcon className="h-3.5 w-3.5" />
            رفع صورة أشعة
          </button>
        </div>
        <input ref={imageInputRef} type="file" accept="image/*" className="hidden" onChange={(e) => handleFilePicked(e, "image")} />
        <input
          ref={docInputRef}
          type="file"
          accept="image/*,.pdf,.csv,.txt"
          className="hidden"
          onChange={(e) => handleFilePicked(e, "document")}
        />
      </div>

      {/* input */}
      <form onSubmit={sendMessage} className="p-4">
        <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-[#122435] px-2 py-2">
          <input
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder="اسأل الدكتور شيئاً بخصوص فحصك..."
            className="flex-1 border-0 bg-transparent px-2 py-1 text-sm text-slate-100 placeholder:text-slate-500 outline-none"
          />
          <button
            type="submit"
            disabled={isLoading || !draft.trim()}
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#19C9B6] text-[#062A26] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Send className="h-4 w-4" />
          </button>
        </div>
      </form>
    </div>
  );
}
````

## File: graduation-project-main/src/components/NotificationBell.tsx
````typescript
import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Bell, Filter, Search } from "lucide-react";

export interface INotification {
  id: string;
  recipient: "patient" | "doctor";
  recipientId: string;
  type:
    | "scan_upload"
    | "lab_result"
    | "verification"
    | "examination_request"
    | "patient_response"
    | "system";
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
  details?: {
    scanId?: string;
    examinationId?: string;
    patientName?: string;
    doctorName?: string;
    diagnosis?: string;
    finalDiagnosis?: string;
    [key: string]: any;
  };
}

interface NotificationBellProps {
  user: {
    role: "patient" | "doctor" | "admin";
    id: string;
    name: string;
  };
  onNotificationClick?: (notification: INotification) => void;
  onMarkReadClick?: (notificationId: string) => void;
  onMarkAllReadClick?: () => void;
}

const COLOR_MAP: Record<string, { bg: string; text: string; iconBg: string; pulse: string }> = {
  scan_upload: { bg: "bg-blue-100", text: "text-blue-800", iconBg: "bg-blue-100 text-blue-800", pulse: "animate-pulse" },
  lab_result: { bg: "bg-teal-100", text: "text-teal-800", iconBg: "bg-teal-100 text-teal-800", pulse: "animate-pulse" },
  verification: { bg: "bg-purple-100", text: "text-purple-800", iconBg: "bg-purple-100 text-purple-800", pulse: "animate-pulse" },
  examination_request: { bg: "bg-orange-100", text: "text-orange-800", iconBg: "bg-orange-100 text-orange-800", pulse: "animate-pulse" },
  patient_response: { bg: "bg-green-100", text: "text-green-800", iconBg: "bg-green-100 text-green-800", pulse: "animate-pulse" },
  system: { bg: "bg-gray-100", text: "text-gray-800", iconBg: "bg-gray-100 text-gray-800", pulse: "" },
};

const FALLBACK_STYLE = { bg: "bg-gray-100", text: "text-gray-600", iconBg: "bg-gray-100 text-gray-600", pulse: "" };

function authHeaders(): Record<string, string> {
  return {
    Authorization: `Bearer ${localStorage.getItem("med_token")}`,
    "Content-Type": "application/json",
  };
}

export default function NotificationBell({
  user,
  onNotificationClick,
  onMarkReadClick,
  onMarkAllReadClick,
}: NotificationBellProps) {
  const [notifications, setNotifications] = useState<INotification[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [filterType, setFilterType] = useState<string | null>(null);
  const [searchText, setSearchText] = useState("");

  const panelRef = useRef<HTMLDivElement>(null);
  const launcherRef = useRef<HTMLDivElement>(null);

  const unreadCount = useMemo(
    () => notifications.filter((n) => !n.read).length,
    [notifications]
  );

  const fetchNotifications = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/notifications", {
        headers: { Authorization: `Bearer ${localStorage.getItem("med_token")}` },
      });
      if (!res.ok) throw new Error("تعذر تحميل الإشعارات");
      const data: INotification[] = await res.json();
      setNotifications(Array.isArray(data) ? data : []);
    } catch (err: any) {
      setError(err?.message || "حدث خطأ غير متوقع");
    } finally {
      setLoading(false);
    }
  }, []);

  const handleMarkRead = useCallback(
    async (notificationId: string) => {
      try {
        const res = await fetch(`/api/notifications/${notificationId}/read`, {
          method: "POST",
          headers: authHeaders(),
          body: JSON.stringify({ readerId: user.id, role: user.role }),
        });
        if (!res.ok) throw new Error("تعذر تحديث الحالة");
        setNotifications((prev) =>
          prev.map((n) => (n.id === notificationId ? { ...n, read: true } : n))
        );
        onMarkReadClick?.(notificationId);
      } catch (err) {
        console.error("Error marking notification as read:", err);
      }
    },
    [user.id, user.role, onMarkReadClick]
  );

  const handleMarkAllRead = useCallback(async () => {
    try {
      const res = await fetch("/api/notifications/mark-all-read", {
        method: "POST",
        headers: authHeaders(),
        body: JSON.stringify({ readerId: user.id, role: user.role }),
      });
      if (!res.ok) throw new Error("تعذر تحديث الكل");
      setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
      onMarkAllReadClick?.();
    } catch (err) {
      console.error("Error marking all as read:", err);
    }
  }, [user.id, user.role, onMarkAllReadClick]);

  const handleItemClick = (notification: INotification) => {
    if (!notification.read) {
      void handleMarkRead(notification.id);
    }
    onNotificationClick?.(notification);
  };

  // Initial load
  useEffect(() => {
    void fetchNotifications();
  }, [fetchNotifications]);

  // Real-time updates (only if socket.io client is available on window)
  useEffect(() => {
    const ioFactory = (window as any).io;
    if (typeof ioFactory !== "function") return;

    const socket = ioFactory();

    socket.on("notification:new", (notification: INotification) => {
      setNotifications((prev) => [notification, ...prev]);
    });

    socket.on("notification:read", (notificationId: string) => {
      setNotifications((prev) =>
        prev.map((n) => (n.id === notificationId ? { ...n, read: true } : n))
      );
    });

    return () => {
      socket.off("notification:new");
      socket.off("notification:read");
      socket.disconnect();
    };
  }, []);

  // Close panel on outside click
  useEffect(() => {
    if (!isPanelOpen) return;
    const onDown = (e: MouseEvent) => {
      const target = e.target as Node;
      if (panelRef.current?.contains(target)) return;
      if (launcherRef.current?.contains(target)) return;
      setIsPanelOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [isPanelOpen]);

  const filteredNotifications = useMemo(() => {
    const q = searchText.trim().toLowerCase();
    return notifications.filter((n) => {
      if (filterType && n.type !== filterType) return false;
      if (q && !`${n.title} ${n.message}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [notifications, filterType, searchText]);

  const renderNotification = (notification: INotification) => {
    const style = COLOR_MAP[notification.type] ?? FALLBACK_STYLE;
    const timeLabel = new Date(notification.createdAt).toLocaleTimeString("ar-EG", {
      hour: "2-digit",
      minute: "2-digit",
    });

    return (
      <li
        key={notification.id}
        onClick={() => handleItemClick(notification)}
        className={`p-3 border-b border-slate-100 last:border-b-0 hover:bg-slate-50 transition-colors cursor-pointer ${
          notification.read ? "" : "font-medium bg-blue-50/30"
        }`}
      >
        <div className="flex items-start gap-3">
          <div
            className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 ${style.iconBg} ${
              notification.read ? "" : style.pulse
            }`}
            aria-hidden="true"
          >
            {notification.type.charAt(0).toUpperCase()}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-bold text-slate-700 mb-0.5 line-clamp-1">
              {notification.title}
            </p>
            <p className="text-[11px] text-slate-500 line-clamp-2">{notification.message}</p>
          </div>
          <div className="flex flex-col items-end gap-0.5 text-[10px] shrink-0">
            <span className={`text-slate-400 ${notification.read ? "opacity-60" : "font-bold"}`}>
              {timeLabel}
            </span>
            {!notification.read && <span className="font-bold text-rose-500">جديد</span>}
          </div>
        </div>
      </li>
    );
  };

  const toolbar = (
    <div className="p-3 border-b border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-2">
      <div className="flex items-center gap-2">
        <Filter className="w-3 h-3 text-slate-400" aria-hidden="true" />
        <select
          value={filterType || ""}
          onChange={(e) => setFilterType(e.target.value || null)}
          aria-label="فلترة حسب نوع الإشعار"
          className="bg-slate-50 border border-slate-200 rounded-xl py-1.5 px-2 text-xs text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
        >
          <option value="">جميع الأنواع</option>
          <option value="scan_upload">تحميل أشعة</option>
          <option value="lab_result">نتائج التحاليل</option>
          <option value="verification">تحقق مهني</option>
          <option value="examination_request">طلبات فحوص</option>
          <option value="patient_response">ردود المرضى</option>
          <option value="system">النظام</option>
        </select>
      </div>
      <div className="flex items-center gap-2">
        <Search className="w-3 h-3 text-slate-400" aria-hidden="true" />
        <input
          type="text"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          placeholder="بحث..."
          aria-label="بحث في الإشعارات"
          className="bg-slate-50 border border-slate-200 rounded-xl py-1.5 px-2 text-xs text-slate-700 w-40 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
        />
      </div>
    </div>
  );

  return (
    <div className="font-sans" dir="rtl">
      <div
        ref={launcherRef}
        role="button"
        tabIndex={0}
        onClick={() => setIsPanelOpen((o) => !o)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setIsPanelOpen((o) => !o);
          }
        }}
        aria-label={isPanelOpen ? "إغلاق الإشعارات" : "فتح الإشعارات"}
        aria-expanded={isPanelOpen}
        className="fixed top-6 right-6 z-40 w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-lg shadow-blue-600/25 hover:scale-105 active:scale-95 transition-transform cursor-pointer"
      >
        <Bell className="w-5 h-5" aria-hidden="true" />
        {unreadCount > 0 && (
          <span
            className="absolute -top-0.5 -right-0.5 min-w-[18px] h-5 px-1 rounded-full bg-rose-500 text-white text-[10px] font-black flex items-center justify-center border-2 border-white"
            aria-hidden="true"
          >
            {unreadCount > 99 ? "99+" : unreadCount}
          </span>
        )}
      </div>

      {isPanelOpen && (
        <div
          ref={panelRef}
          role="dialog"
          aria-label="مركز الإشعارات"
          className="fixed top-20 right-6 z-50 w-full max-w-sm bg-white border border-slate-200 rounded-3xl shadow-2xl overflow-hidden"
        >
          <div className="p-4 border-b border-slate-100 bg-slate-50/60 flex items-center justify-between">
            <h3 className="font-extrabold text-slate-800 text-sm flex items-center gap-1.5">
              <Bell className="w-4 h-4 text-blue-600" aria-hidden="true" />
              الإشعارات
            </h3>
            <button
              type="button"
              onClick={handleMarkAllRead}
              disabled={unreadCount === 0 || loading}
              aria-label="تعليم كل الإشعارات كمقروءة"
              className="text-[10px] font-bold text-blue-600 bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-lg cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              تعليم الكل كمقروء
            </button>
          </div>

          {loading && (
            <div className="p-6 text-center">
              <span className="text-sm text-slate-500">جاري التحميل...</span>
            </div>
          )}

          {!loading && error && (
            <div className="m-3 p-3 bg-rose-50 border border-rose-100 rounded-xl text-rose-600 text-sm">
              {error}
            </div>
          )}

          {!loading && !error && (
            <>
              {notifications.length > 0 && toolbar}
              {filteredNotifications.length > 0 ? (
                <ul className="max-h-80 overflow-y-auto">
                  {filteredNotifications.map(renderNotification)}
                </ul>
              ) : (
                <div className="p-8 text-center text-slate-400">
                  <Bell className="w-12 h-12 mx-auto mb-3 opacity-50" aria-hidden="true" />
                  <p className="font-medium">
                    {filterType || searchText ? "لا توجد إشعارات مطابقة" : "لا توجد إشعارات"}
                  </p>
                </div>
              )}
              <div className="p-3 border-t border-slate-100 flex justify-end">
                <button
                  type="button"
                  onClick={() => setIsPanelOpen(false)}
                  aria-label="إغلاق الإشعارات"
                  className="py-1.5 px-3 rounded-xl text-xs font-bold bg-slate-100 hover:bg-slate-200/80 transition-colors"
                >
                  إغلاق
                </button>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
````

## File: graduation-project-main/src/components/PatientDoctorChat.tsx
````typescript
import React, { useEffect, useRef, useState } from "react";
import { Send, Loader2, Stethoscope, Phone, Video, Mic, MicOff, X } from "lucide-react";
import { useLiveCall } from "../hooks/useLiveCall";
import LiveCallModal from "./LiveCallModal";
import { createSpeechRecognition, SpeechRecognitionLike, SpeechRecognitionWindow } from "../lib/speech-recognition";

interface StoredChatMessage {
  id: string;
  senderId: string;
  senderRole: "doctor" | "patient";
  recipientDoctorId?: string;
  text: string;
  sentAt: string;
}

interface Doctor {
  id: string;
  name: string;
  specialty?: string;
  specialtyLabel?: string;
  avatarUrl?: string;
}

interface PatientDoctorChatProps {
  patientId: string;
  patientName: string;
}

export default function PatientDoctorChat({ patientId, patientName }: PatientDoctorChatProps) {
  const [doctor, setDoctor] = useState<Doctor | null>(null);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [specialtyFilter, setSpecialtyFilter] = useState("all");
  const [messages, setMessages] = useState<StoredChatMessage[]>([]);
  const [draft, setDraft] = useState("");
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [listening, setListening] = useState(false);
  const [speechLanguage, setSpeechLanguage] = useState("ar-EG");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const speechRecognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const draftBeforeVoiceRef = useRef("");
  const voiceCancelledRef = useRef(false);

  const call = useLiveCall();

  const loadDoctorAndMessages = async (doctorId?: string) => {
    setLoading(true);
    try {
      const [doctorsRes, summaryRes] = await Promise.all([
        fetch("/api/doctors"),
        fetch(`/api/conversations/${patientId}/patient-summary${doctorId ? `?doctorId=${encodeURIComponent(doctorId)}` : ""}`)
      ]);

      if (doctorsRes.ok) {
        const availableDoctors: Doctor[] = await doctorsRes.json();
        setDoctors(availableDoctors);
        setDoctor((current) => {
          if (current && availableDoctors.some((item) => item.id === current.id)) return current;
          return availableDoctors[0] || null;
        });
      }

      if (summaryRes.ok) {
        const data = await summaryRes.json();
        setMessages(data.messages || []);
      }

      // mark as read for the patient
      fetch(`/api/conversations/${patientId}/read`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role: "patient" })
      }).catch(() => {});

      setError(null);
    } catch {
      setError("تعذر تحميل المحادثة، حاول تحديث الصفحة.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDoctorAndMessages(doctor?.id);
    const interval = setInterval(() => loadDoctorAndMessages(doctor?.id), 10000);
    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [patientId, doctor?.id]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    return () => {
      const recognition = speechRecognitionRef.current;
      speechRecognitionRef.current = null;
      if (!recognition) return;
      recognition.onresult = null;
      recognition.onerror = null;
      recognition.onend = null;
      recognition.abort();
    };
  }, []);

  const toggleVoiceInput = () => {
    if (listening) {
      speechRecognitionRef.current?.stop();
      return;
    }

    voiceCancelledRef.current = false;
    draftBeforeVoiceRef.current = draft;
    let recognition: SpeechRecognitionLike | null = null;
    recognition = createSpeechRecognition(window as SpeechRecognitionWindow, speechLanguage, {
      onStart: () => {
        setError(null);
        setListening(true);
      },
      onTranscript: (transcript) => {
        if (voiceCancelledRef.current) return;
        setDraft((current) => `${current}${current.trim() ? " " : ""}${transcript}`);
      },
      onError: (recognitionError) => {
        setListening(false);
        if (speechRecognitionRef.current === recognition) speechRecognitionRef.current = null;
        if (recognitionError === "aborted") return;
        setError(recognitionError === "not-allowed" || recognitionError === "service-not-allowed"
          ? "تم رفض إذن الميكروفون. اسمح للمتصفح باستخدام الميكروفون ثم حاول مرة أخرى."
          : "تعذر التقاط الصوت. تحقق من الميكروفون والاتصال الآمن بالمتصفح ثم حاول مرة أخرى.");
      },
      onEnd: () => {
        setListening(false);
        if (speechRecognitionRef.current === recognition) speechRecognitionRef.current = null;
      }
    });
    if (!recognition) {
      setError("التعرف على الصوت غير مدعوم في هذا المتصفح. جرّب Chrome أو Edge، أو اكتب رسالتك.");
      return;
    }

    speechRecognitionRef.current = recognition;
    try {
      recognition.start();
    } catch {
      speechRecognitionRef.current = null;
      setListening(false);
      setError("تعذر تشغيل الميكروفون، حاول مرة أخرى.");
    }
  };

  const cancelVoiceInput = () => {
    voiceCancelledRef.current = true;
    speechRecognitionRef.current?.abort();
    speechRecognitionRef.current = null;
    setDraft(draftBeforeVoiceRef.current);
    setListening(false);
  };

  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text || sending || !doctor) return;

    setSending(true);
    setDraft("");
    try {
      const res = await fetch(`/api/conversations/${patientId}/messages`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text,
          senderId: patientId,
          senderRole: "patient",
          recipientDoctorId: doctor?.id
        })
      });
      if (!res.ok) throw new Error();
      const saved = await res.json();
      setMessages((prev) => [...prev, saved]);
    } catch {
      setError("تعذر إرسال الرسالة، حاول مرة أخرى.");
      setDraft(text);
    } finally {
      setSending(false);
    }
  };

  const formatTime = (iso: string) => new Date(iso).toLocaleTimeString("ar-EG", { hour: "2-digit", minute: "2-digit" });
  const specialties = [...new Set(doctors.map((item) => item.specialtyLabel || item.specialty).filter(Boolean))] as string[];
  const filteredDoctors = specialtyFilter === "all"
    ? doctors
    : doctors.filter((item) => (item.specialtyLabel || item.specialty) === specialtyFilter);

  return (
    <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden flex flex-col h-[600px]">
      <div className="p-5 border-b border-slate-100 flex items-center justify-between gap-3 bg-slate-50/60">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-11 h-11 rounded-2xl bg-[#0FA3A3]/10 border border-[#0FA3A3]/30 flex items-center justify-center text-[#0F8F8F] shrink-0">
            <Stethoscope className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-extrabold text-slate-800 truncate">{doctor?.name || "طبيبك المعالج"}</p>
            <p className="text-[11px] text-slate-400">{doctor?.specialty || "متاح للرد على استفساراتك"}</p>
          </div>
        </div>
        {doctor && (
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => call.startCall(doctor.id, doctor.name, "audio")}
              className="w-9 h-9 rounded-xl bg-[#0FA3A3]/10 border border-[#0FA3A3]/30 text-[#0F8F8F] flex items-center justify-center hover:bg-[#0FA3A3]/20"
              aria-label="مكالمة صوتية"
              title="مكالمة صوتية"
            >
              <Phone className="w-4 h-4" />
            </button>
            <button
              onClick={() => call.startCall(doctor.id, doctor.name, "video")}
              className="w-9 h-9 rounded-xl bg-[#0FA3A3]/10 border border-[#0FA3A3]/30 text-[#0F8F8F] flex items-center justify-center hover:bg-[#0FA3A3]/20"
              aria-label="مكالمة فيديو"
              title="مكالمة فيديو"
            >
              <Video className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      <div className="p-3 border-b border-slate-100 bg-white">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-[11px] font-bold text-slate-500 shrink-0">مجال الطبيب:</span>
          <select
            value={specialtyFilter}
            onChange={(event) => setSpecialtyFilter(event.target.value)}
            className="flex-1 min-w-0 border border-slate-200 rounded-lg px-2 py-1.5 text-[11px] font-bold text-slate-700 bg-slate-50"
          >
            <option value="all">كل التخصصات</option>
            {specialties.map((specialty) => (
              <option key={specialty} value={specialty}>{specialty}</option>
            ))}
          </select>
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1">
          {filteredDoctors.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setDoctor(item)}
              className={`min-w-[150px] p-2.5 rounded-xl border text-right flex items-center gap-2 ${
                doctor?.id === item.id
                  ? "border-[#0FA3A3] bg-[#0FA3A3]/8"
                  : "border-slate-200 bg-slate-50/50"
              }`}
            >
              {item.avatarUrl ? (
                <img src={item.avatarUrl} alt="" className="w-8 h-8 rounded-full object-cover" />
              ) : (
                <span className="w-8 h-8 rounded-full bg-[#0FA3A3]/10 flex items-center justify-center text-[#0F8F8F]">
                  <Stethoscope className="w-4 h-4" />
                </span>
              )}
              <span className="min-w-0">
                <span className="block text-[11px] font-extrabold text-slate-800 truncate">{item.name}</span>
                <span className="block text-[9px] text-slate-400 truncate">{item.specialtyLabel || item.specialty || "طبيب عام"}</span>
              </span>
            </button>
          ))}
          {filteredDoctors.length === 0 && (
            <p className="text-[11px] text-slate-400 py-2">لا يوجد أطباء متاحون في هذا التخصص حالياً.</p>
          )}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-2.5">
        {loading ? (
          <div className="flex flex-col items-center justify-center h-full gap-2 text-slate-400">
            <Loader2 className="w-5 h-5 animate-spin" />
            <span className="text-[11px] font-bold">جاري تحميل المحادثة...</span>
          </div>
        ) : messages.length === 0 ? (
          <p className="text-slate-400 text-xs text-center py-10">
            لا توجد رسائل بعد. اكتب أول رسالة لطبيبك وهيوصله إشعار بيها.
          </p>
        ) : (
          messages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.senderRole === "patient" ? "justify-end" : "justify-start"}`}>
              <div
                className={`max-w-[78%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                  msg.senderRole === "patient" ? "bg-[#0F2A43] text-white" : "bg-slate-100 text-slate-800"
                }`}
              >
                <p>{msg.text}</p>
                <span className={`block text-[9px] mt-1 font-mono ${msg.senderRole === "patient" ? "text-white/60" : "text-slate-400"}`}>
                  {formatTime(msg.sentAt)}
                </span>
              </div>
            </div>
          ))
        )}
        <div ref={messagesEndRef} />
      </div>

      {error && <p className="px-4 py-2 text-[11px] font-bold text-rose-600 bg-rose-50 border-t border-rose-100">{error}</p>}

      <form onSubmit={sendMessage} className="p-4 border-t border-slate-100 space-y-2">
        {listening && (
          <div className="flex items-center justify-between gap-2 text-[11px] text-rose-700" role="status" aria-live="polite">
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" aria-hidden="true" />
              جارٍ الاستماع — أوقف التسجيل ثم راجع النص قبل الإرسال.
            </span>
            <button type="button" onClick={cancelVoiceInput} className="inline-flex items-center gap-1 font-bold">
              <X className="w-3.5 h-3.5" /> إلغاء
            </button>
          </div>
        )}
        <div className="flex items-center gap-2">
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="اكتب رسالتك لطبيبك..."
            disabled={sending}
            dir="auto"
            className="flex-1 min-w-0 bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0FA3A3]/20 disabled:opacity-60"
          />
          <select
            value={speechLanguage}
            onChange={(event) => setSpeechLanguage(event.target.value)}
            disabled={listening || sending}
            aria-label="لغة الإملاء الصوتي"
            className="h-10 max-w-24 rounded-xl border border-slate-200 bg-slate-50 px-2 text-[10px] font-bold text-slate-600 disabled:opacity-50"
          >
            <option value="ar-EG">العربية</option>
            <option value="en-US">English</option>
          </select>
          <button
            type="button"
            onClick={toggleVoiceInput}
            disabled={sending}
            aria-label={listening ? "إيقاف إدخال الرسالة بالصوت" : "بدء الإملاء الصوتي"}
            title={listening ? "إيقاف التسجيل" : "بدء الإملاء الصوتي"}
            className={`w-10 h-10 rounded-xl border flex items-center justify-center transition-colors shrink-0 ${
              listening
                ? "bg-rose-50 border-rose-200 text-rose-600 animate-pulse"
                : "bg-slate-50 border-slate-200 text-slate-500 hover:text-[#0F8F8F] hover:border-[#0FA3A3]/40"
            } disabled:opacity-40`}
          >
            {listening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
          </button>
          <button
            type="submit"
            disabled={sending || listening || !draft.trim()}
            aria-label="إرسال الرسالة"
            className="w-10 h-10 rounded-xl bg-[#0FA3A3] hover:bg-[#0F8F8F] text-white flex items-center justify-center transition-colors disabled:opacity-40 shrink-0"
          >
            {sending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
          </button>
        </div>
      </form>

      <LiveCallModal
        status={call.status}
        callType={call.callType}
        remoteName={call.remoteName}
        incomingCall={call.incomingCall}
        muted={call.muted}
        cameraOff={call.cameraOff}
        errorMsg={call.errorMsg}
        localVideoRef={call.localVideoRef}
        remoteVideoRef={call.remoteVideoRef}
        remoteAudioRef={call.remoteAudioRef}
        onAccept={call.acceptCall}
        onReject={call.rejectCall}
        onEnd={call.endCall}
        onToggleMute={call.toggleMute}
        onToggleCamera={call.toggleCamera}
      />
    </div>
  );
}
````

## File: graduation-project-main/src/components/PatientNotificationBell.tsx
````typescript
import React from "react";
import { Bell, X } from "lucide-react";

interface Notification {
  id: string;
  title: string;
  message: string;
  type: "upload" | "approval" | "verification" | "general";
  read: boolean;
  createdAt: string;
}

interface PatientNotificationBellProps {
  unreadCount: number;
  showPanel: boolean;
  setShowPanel: (v: boolean) => void;
  onNotificationOpen?: () => void;
}

export function PatientNotificationBell({ unreadCount, showPanel, setShowPanel, onNotificationOpen }: PatientNotificationBellProps) {
  return (
    <div className="relative flex items-center gap-2">
      <button
        onClick={(e) => {
          e.stopPropagation();
          setShowPanel(!showPanel);
        }}
        className="flex items-center justify-center gap-2 rounded-full px-3 py-1.5 text-sm font-medium transition-all cursor-pointer hover:bg-slate-100 hover:text-slate-800 relative z-10"
        aria-label="الإشعارات"
      >
        <Bell className="w-4 h-4" aria-hidden="true" />
        <span className="relative">
          {unreadCount > 0 && (
            <span
              className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border-2 border-white bg-blue-500 animate-pulse"
              title="إشعارات جديدة"
            />
          )}
          {unreadCount > 0 && (
            <span
              className="absolute -top-1.5 -right-1.5 w-3 h-3 rounded-full border-2 border-white bg-red-500 animate-pulse"
              title="إشعارات عاجلة"
            />
          )}
        </span>
      </button>

      {showPanel && (
        <div
          className="absolute right-0 mt-2 w-80 rounded-2xl bg-white shadow-2xl border border-slate-200 z-20 animate-fade-in"
          dir="rtl"
        >
          <div className="p-4 border-b border-slate-100">
            <h4 className="font-extrabold text-slate-800 text-sm">الإشعارات</h4>
            <button
              onClick={() => setShowPanel(false)}
              className="ml-auto text-slate-400 hover:text-slate-800 text-xs font-bold transition-pointer"
              aria-label="إغلاق الإشعارات"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>

          {unreadCount === 0 ? (
            <div className="p-6 text-center text-slate-400">
              <Bell className="w-8 h-8 mx-auto mb-2" aria-hidden="true" />
              <p>لا توجد إشعارات جديدة</p>
            </div>
          ) : (
            <div className="p-2">
              <span className="text-[10px] text-slate-500">لديك {unreadCount} إشعار جديد</span>
            </div>
          )}

          <div className="pt-3 flex justify-between">
            <button
              onClick={() => {
                onNotificationOpen?.();
                setShowPanel(false);
              }}
              className="text-[10px] text-blue-600 hover:underline"
            >
              عرض جميع الإشعارات
            </button>
            <button
              onClick={() => setShowPanel(false)}
              className="text-[10px] text-slate-400 hover:underline"
            >
              إغلاق
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
````

## File: graduation-project-main/src/components/PatientView.tsx
````typescript
import React, { useState, useEffect, useRef } from "react";
import { User, MedicalScan, ScanType, ScanStatus, Severity } from "../types";
import {
  Camera,
  FileText,
  Activity,
  Sparkles,
  Trash2,
  Printer,
  User as UserIcon,
  Bot,
  X,
  History as HistoryIcon,
  ScanLine,
  Image as ImageIcon,
  FileIcon,
  Send,
  Pencil,
  Check,
  Download,
  Maximize2,
  Minimize2,
  MessageCircle,
  Bell as BellIcon
} from "lucide-react";
import { useNotifications } from "../hooks/useNotifications";
import PatientDoctorChat from "./PatientDoctorChat";
import MedicalChatbot from "./MedicalChatbotPanel";
import { PatientNotificationBell } from "./PatientNotificationBell";

/* ------------------------------------------------------------------ */
/*  Types local to this view (safe additions — wire into ../types     */
/*  when convenient: User.avatarUrl?: string)                         */
/* ------------------------------------------------------------------ */
type TabKey = "scan" | "profile" | "history" | "doctorChat";

interface PatientViewProps {
  user: User;
}

export default function PatientView({ user }: PatientViewProps) {
  /* ---------------- notification state --------------- */
  const { notifications, unreadCount, loading, error, markAsRead, markAllAsRead, filteredNotifications } = useNotifications({ user });
  const [showPatientNotificationPanel, setShowPatientNotificationPanel] = useState(false);

/* ---------------- core scan / diagnostic state (unchanged logic) --------------- */
  const [activeScan, setActiveScan] = useState<MedicalScan | null>(null);
  const [scanType, setScanType] = useState<ScanType>(ScanType.XRAY);
  const [scansList, setScansList] = useState<MedicalScan[]>([]);
  const [customFileBase64, setCustomFileBase64] = useState<string | null>(null);
  const [scanning, setScanning] = useState(false);
  const [scanStatusMsg, setScanStatusMsg] = useState("");
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [scanSpecialty, setScanSpecialty] = useState("general");

  /* ---------------- profile state --------------- */
  const [avatarUrl, setAvatarUrl] = useState<string | undefined>(user.avatarUrl);
  const [editablePatient, setEditablePatient] = useState<User>(user);
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const patientNameRef = useRef<HTMLInputElement>(null);
  const patientAgeRef = useRef<HTMLInputElement>(null);
  const patientGenderRef = useRef<HTMLInputElement>(null);
  const patientPhoneRef = useRef<HTMLInputElement>(null);
  const avatarInputRef = useRef<HTMLInputElement>(null);
  const scanCameraInputRef = useRef<HTMLInputElement>(null);

  /* ---------------- history / uploaded files (separate from analyzed scans) --------------- */
  const [patientFiles, setPatientFiles] = useState<MedicalScan[]>([]);

  /* ---------------- navigation --------------- */
  const [activeTab, setActiveTab] = useState<TabKey>(avatarUrl ? "scan" : "profile");

  /* ---------------- floating chatbot launcher --------------- */
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isChatMaximized, setIsChatMaximized] = useState(false);

  /* ------------------------------------------------------------------ */
  /*  data fetching                                                      */
  /* ------------------------------------------------------------------ */
  const fetchMyScans = () => {
    fetch(`/api/scans?patientId=${user.id}`)
      .then((res) => res.json())
      .then((data) => {
        setScansList(data);
        setPatientFiles(data);
        if (data.length > 0 && !activeScan) {
          setActiveScan(data[0]);
        }
      })
      .catch((err) => console.error("Error fetching scans:", err));
  };

  useEffect(() => {
    fetchMyScans();
  }, [user.id]);

  /* ------------------------------------------------------------------ */
  /*  file handlers                                                      */
  /* ------------------------------------------------------------------ */
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadError(null);
    const reader = new FileReader();
    reader.onloadend = () => setCustomFileBase64(reader.result as string);
    reader.onerror = () => setUploadError("فشل في قراءة وتجهيز الملف المختار من جهازك.");
    reader.readAsDataURL(file);
  };

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      const dataUrl = reader.result as string;
      setAvatarUrl(dataUrl);
      fetch(`/api/patients/${user.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ avatarUrl: dataUrl })
      }).catch((err) => console.error("فشل حفظ الصورة الشخصية:", err));
    };
    reader.readAsDataURL(file);
  };

  const saveProfile = () => {
    const updated = {
      name: patientNameRef.current?.value || user.name,
      age: Number(patientAgeRef.current?.value) || user.age,
      gender: patientGenderRef.current?.value || user.gender,
      phone: patientPhoneRef.current?.value || user.phone
    };
    setEditablePatient({ ...editablePatient, ...updated });
    setIsEditingProfile(false);
    fetch(`/api/patients/${user.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updated)
    }).catch((err) => console.error("فشل حفظ بيانات المريض:", err));
  };

  const removePatientFile = (scanId: string) => {
    setPatientFiles((prev) => prev.filter((scan: MedicalScan) => scan.id !== scanId));
    setScansList((prev) => prev.filter((scan: MedicalScan) => scan.id !== scanId));
  };

  const addRawFileToHistory = async () => {
    if (!customFileBase64) {
      setUploadError("يرجى اختيار ملف قبل حفظه في السجل.");
      return;
    }

    try {
      const response = await fetch("/api/scans/raw", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          patientId: user.id,
          scanType,
          specialty: scanSpecialty,
          imageUrl: customFileBase64
        })
      });
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "تعذر حفظ الملف في السجل.");
      }

      const newScan = await response.json();
      setPatientFiles((prev) => [newScan, ...prev]);
      setScansList((prev) => [newScan, ...prev]);
      setActiveScan(newScan);
      setCustomFileBase64(null);
      setUploadError(null);
    } catch (error: any) {
      setUploadError(error.message || "تعذر حفظ الملف في السجل.");
    }
  };

  const handlePrint = () => window.print();

  const isPdf = (url?: string) => !!url && url.startsWith("data:application/pdf");

  /* ------------------------------------------------------------------ */
  /*  run AI analysis                                                    */
  /* ------------------------------------------------------------------ */
  const runAnalysis = async (targetImage: string, overrideScanType?: ScanType) => {
    if (!targetImage) {
      setUploadError("يرجى اختيار أشعة أو تحليل طبي أولاً.");
      return;
    }
    setActiveTab("scan");
    setScanning(true);
    setUploadError(null);

    const messages = [
      "جاري تحميل الأنسجة وتصحيح زوايا الصورة...",
      "جاري تحليل الكثافة الكيميائية الحيوية بالأشعة...",
      "الاتصال بخادم المعالجة العصبية للنموذج الذكي...",
      "جاري صياغة التشخيص النهائي ومطابقة التوصيات السلوكية..."
    ];
    let msgIndex = 0;
    setScanStatusMsg(messages[0]);
    const interval = setInterval(() => {
      msgIndex++;
      if (msgIndex < messages.length) setScanStatusMsg(messages[msgIndex]);
    }, 900);

    try {
      const response = await fetch("/api/diagnose", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          patientId: user.id,
          patientName: editablePatient.name,
          patientAge: editablePatient.age,
          patientGender: editablePatient.gender,
          scanType: overrideScanType || scanType,
          specialty: scanSpecialty,
          imageUrl: targetImage
        })
      });
      if (!response.ok) {
        const errJson = await response.json();
        throw new Error(errJson.error || "فشل النظام في تشخيص صورتك بالذكاء الاصطناعي.");
      }
      const newScan = await response.json();
      setScansList((prev) => [newScan, ...prev]);
      setPatientFiles((prev) => [newScan, ...prev.filter((scan) => scan.id !== newScan.id)]);
      setActiveScan(newScan);
      setCustomFileBase64(null);
    } catch (err: any) {
      setUploadError(err.message || "حدث خطأ غير متوقع أثناء معالجة الصورة.");
    } finally {
      clearInterval(interval);
      setScanning(false);
    }
  };

  const handleRunAnalysis = () => runAnalysis(customFileBase64 || "");

  const handleChatUploadFile = (file: File, kind: "image" | "document") => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const dataUrl = reader.result as string;
      runAnalysis(dataUrl);
    };
    reader.readAsDataURL(file);
  };

  /* ------------------------------------------------------------------ */
  /*  UI                                                                 */
  /* ------------------------------------------------------------------ */
  return (
    <div className="min-h-screen bg-[#F5F8FA] text-right font-sans" dir="rtl">
      <div className="max-w-[1400px] mx-auto p-6 flex flex-col lg:flex-row gap-6">
        {/* ============================= SIDEBAR ============================= */}
        <aside className="lg:w-72 shrink-0 space-y-4">
          {/* brand header */}
          <div className="bg-[#0F2A43] text-white rounded-3xl p-5 relative overflow-hidden shadow-sm">
            <div className="absolute -left-6 -top-6 w-24 h-24 rounded-full bg-[#0FA3A3]/20" />
            <div className="relative flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-2xl bg-[#0FA3A3]/20 border border-[#0FA3A3]/40 flex items-center justify-center">
                <Activity className="w-5 h-5 text-[#5FE1D8]" />
              </div>
              <div>
                <h1 className="font-black text-sm leading-tight">مركز التنبؤ الطبي المتكامل</h1>
                <p className="text-[10px] text-white/60 mt-0.5">منصتك الرقمية للتشخيص والمتابعة</p>
              </div>
            </div>
            <div className="relative grid grid-cols-2 gap-2 mt-4">
              <div className="bg-white/10 rounded-2xl p-2.5 text-center">
                <span className="text-[10px] text-white/60 block font-bold">فحوصاتك</span>
                <span className="text-lg font-extrabold font-mono text-[#5FE1D8]">{scansList.length}</span>
              </div>
              <div className="bg-white/10 rounded-2xl p-2.5 text-center">
                <span className="text-[10px] text-white/60 block font-bold">تقارير منتهية</span>
                <span className="text-lg font-extrabold font-mono text-emerald-300">
                  {scansList.filter((s) => s.status === ScanStatus.COMPLETED).length}
                </span>
              </div>
            </div>
          </div>

          {/* nav */}
          <nav className="bg-white border border-slate-200 rounded-3xl p-2.5 space-y-1.5 shadow-xs">
            <SidebarButton
              icon={<ScanLine className="w-4 h-4" />}
              label="فحص جديد"
              active={activeTab === "scan"}
              onClick={() => setActiveTab("scan")}
            />
            <SidebarButton
              icon={<UserIcon className="w-4 h-4" />}
              label="الملف الشخصي"
              active={activeTab === "profile"}
              onClick={() => setActiveTab("profile")}
              badge={!avatarUrl ? "أكمل ملفك" : undefined}
            />
            <SidebarButton
              icon={<HistoryIcon className="w-4 h-4" />}
              label="السجل الطبي"
              active={activeTab === "history"}
              onClick={() => setActiveTab("history")}
              badge={patientFiles.length ? String(patientFiles.length) : undefined}
            />
            <SidebarButton
              icon={<MessageCircle className="w-4 h-4" />}
              label="التواصل مع طبيبك"
              active={activeTab === "doctorChat"}
              onClick={() => setActiveTab("doctorChat")}
            />
          </nav>

          {/* patient mini card */}
          <button
            onClick={() => setActiveTab("profile")}
            className="w-full bg-white border border-slate-200 rounded-3xl p-4 flex items-center gap-3 text-right shadow-xs hover:border-[#0FA3A3]/40 transition"
          >
            <div className="w-12 h-12 rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 flex items-center justify-center shrink-0">
              {avatarUrl ? (
                <img src={avatarUrl} className="w-full h-full object-cover" alt="صورة المريض" />
              ) : (
                <UserIcon className="w-5 h-5 text-slate-400" />
              )}
            </div>
            <div className="min-w-0">
              <p className="text-xs font-extrabold text-slate-800 truncate">{editablePatient.name || user.name}</p>
              <p className="text-[10px] text-slate-400">{editablePatient.age || "—"} عاماً</p>
            </div>
                    </button>
          <PatientNotificationBell
            unreadCount={unreadCount}
            showPanel={showPatientNotificationPanel}
            setShowPanel={setShowPatientNotificationPanel}
            onNotificationOpen={() => setActiveTab("profile")}
          />
        </aside>

        {/* ============================= MAIN ============================= */}
        <main className="flex-1 min-w-0 space-y-6">
          {activeTab === "profile" && (
            <ProfileTab
              avatarUrl={avatarUrl}
              avatarInputRef={avatarInputRef}
              onAvatarChange={handleAvatarChange}
              editablePatient={editablePatient}
              isEditing={isEditingProfile}
              setIsEditing={setIsEditingProfile}
              onSave={saveProfile}
              patientNameRef={patientNameRef}
              patientAgeRef={patientAgeRef}
              patientGenderRef={patientGenderRef}
              patientPhoneRef={patientPhoneRef}
              scansCount={scansList.length}
              filesCount={patientFiles.length}
            />
          )}

          {activeTab === "history" && (
            <HistoryTab
              files={patientFiles}
              onOpen={(scan: MedicalScan) => {
                setActiveScan(scan);
                setActiveTab("scan");
              }}
              onRemove={removePatientFile}
              isPdf={isPdf}
            />
          )}

          {activeTab === "doctorChat" && <PatientDoctorChat patientId={user.id} patientName={user.name} />}

          {activeTab === "scan" && (
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
              <div className="xl:col-span-1 space-y-6">
                <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-xs space-y-4">
                  <label className="flex flex-col items-center justify-center border-2 border-dashed border-slate-200 hover:border-[#0FA3A3]/50 bg-slate-50/40 p-4 rounded-xl cursor-pointer transition-colors group">
                    <div className="flex justify-center items-center p-4 w-full">
                      <span className="text-base font-extrabold text-[#0F8F8F] bg-[#0FA3A3]/10 px-6 py-3 rounded-xl border border-[#0FA3A3]/30 text-center block">
                        رفع صورة أشعة طبية أو تحليل طبي
                      </span>
                    </div>
                    <span className="text-[9px] text-slate-400 mt-1">يدعم PNG, JPG, JPEG, PDF</span>
                    <input type="file" accept="image/*,application/pdf" onChange={handleFileChange} className="hidden" />
                  </label>
                  <button
                    type="button"
                    onClick={() => scanCameraInputRef.current?.click()}
                    className="w-full py-3 border border-[#0FA3A3]/30 bg-[#0FA3A3]/5 text-[#0F8F8F] font-extrabold text-xs rounded-xl flex items-center justify-center gap-2 hover:bg-[#0FA3A3]/10 transition"
                  >
                    <Camera className="w-4 h-4" />
                    التصوير مباشرة من الكاميرا
                  </button>
                  <input
                    ref={scanCameraInputRef}
                    type="file"
                    accept="image/*"
                    capture="environment"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-1.5">
                      تخصص الأشعة أو التحليل
                    </label>
                    <select
                      value={scanSpecialty}
                      onChange={(event) => setScanSpecialty(event.target.value)}
                      className="w-full border border-slate-200 bg-white rounded-xl px-3 py-2.5 text-xs font-bold text-slate-700 outline-none focus:ring-2 focus:ring-[#0FA3A3]/30"
                    >
                      <option value="cardiology">القلب والأوعية الدموية</option>
                      <option value="pulmonology">الصدر والرئة</option>
                      <option value="orthopedics">العظام</option>
                      <option value="neurology">المخ والأعصاب</option>
                      <option value="dermatology">الجلدية</option>
                      <option value="radiology">الأشعة</option>
                      <option value="ophthalmology">العيون</option>
                      <option value="gastroenterology">الجهاز الهضمي</option>
                      <option value="general">مش متأكد / الباطنة العامة</option>
                    </select>
                  </div>
                  {customFileBase64 && (
                    <div className="mt-2 text-xs bg-emerald-50 text-emerald-600 p-2.5 border border-emerald-100 rounded-xl flex items-center justify-between">
                      <span className="font-medium">تم رفع وتشفير الملف الخاص بك</span>
                      <span className="font-extrabold">✓ جاهز للتحليل</span>
                    </div>
                  )}
                  {uploadError && (
                    <p className="text-xs text-rose-600 bg-rose-50 border border-rose-100 p-2.5 rounded-xl leading-relaxed">
                      ⚠️ {uploadError}
                    </p>
                  )}
                  <button
                    onClick={handleRunAnalysis}
                    disabled={scanning}
                    className="w-full mt-2 py-3.5 bg-gradient-to-r from-[#0FA3A3] to-[#0F2A43] font-extrabold text-white text-xs rounded-xl shadow-md flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-40 transition-transform hover:-translate-y-0.5"
                  >
                    <Activity className={`w-4 h-4 ${scanning ? "animate-spin" : ""}`} />
                    <span>{scanning ? "جاري تشخيص الأشعة..." : "تحليل الأشعة بالذكاء الاصطناعي"}</span>
                  </button>
                  <button
                    onClick={addRawFileToHistory}
                    className="w-full py-2.5 bg-white border border-slate-200 font-bold text-slate-600 text-[11px] rounded-xl hover:bg-slate-50 transition"
                  >
                    حفظ الملف في السجل بدون تحليل
                  </button>
                </div>
              </div>

              <div className="xl:col-span-2 space-y-6">
                {scanning ? (
                  <ScanningPanel image={customFileBase64 || undefined} message={scanStatusMsg} />
                ) : activeScan ? (
                  <ReportPanel
                    scan={activeScan}
                    onPrint={handlePrint}
                    onAskDoctor={() => setIsChatOpen(true)}
                  />
                ) : (
                  <EmptyScanPanel />
                )}
              </div>
            </div>
          )}
        </main>
      </div>

      {/* ============================= FLOATING CHATBOT LAUNCHER ============================= */}
      <button
        onClick={() => setIsChatOpen(true)}
        className="fixed bottom-6 left-6 z-40 w-16 h-16 rounded-full bg-[#0F2A43] shadow-lg shadow-[#0F2A43]/30 flex items-center justify-center group"
        aria-label="فتح دكتورك الشخصي"
      >
        <span className="absolute inset-0 rounded-full bg-[#0FA3A3]/40 animate-ping" />
        <span className="relative w-full h-full rounded-full bg-gradient-to-br from-[#0FA3A3] to-[#0F2A43] flex items-center justify-center border-2 border-white/20">
          <Bot className="w-7 h-7 text-white" />
        </span>
      </button>

      {isChatOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:justify-start bg-black/30 p-0 sm:p-6">
          <div
            className={`bg-white shadow-2xl overflow-hidden relative transition-all duration-200 ${
              isChatMaximized
                ? "w-full h-full sm:w-[95vw] sm:h-[92vh] rounded-none sm:rounded-3xl"
                : "w-full sm:w-[420px] h-[85vh] sm:h-[640px] sm:rounded-3xl rounded-t-3xl"
            }`}
          >
            <div className="absolute top-3 left-3 z-10 flex items-center gap-2">
              <button
                onClick={() => setIsChatMaximized((prev) => !prev)}
                className="w-8 h-8 rounded-full bg-white/90 border border-slate-200 text-slate-500 hover:text-slate-800 flex items-center justify-center shadow-sm"
                aria-label={isChatMaximized ? "تصغير" : "تكبير"}
              >
                {isChatMaximized ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
              </button>
              <button
                onClick={() => setIsChatOpen(false)}
                className="w-8 h-8 rounded-full bg-white/90 border border-slate-200 text-slate-500 hover:text-slate-800 flex items-center justify-center shadow-sm"
                aria-label="إغلاق"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="h-full">
              <MedicalChatbot
                activeScanResult={activeScan?.result}
                onUploadFile={handleChatUploadFile}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ==================================================================== */
/*  Sub-components                                                       */
/* ==================================================================== */

function SidebarButton({
  icon,
  label,
  active,
  onClick,
  badge
}: {
  icon: React.ReactNode;
  label: string;
  active: boolean;
  onClick: () => void;
  badge?: string;
}) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center justify-between gap-2 px-3.5 py-3 rounded-2xl text-xs font-extrabold transition-colors ${
        active ? "bg-[#0FA3A3]/10 text-[#0F8F8F]" : "text-slate-600 hover:bg-slate-50"
      }`}
    >
      <span className="flex items-center gap-2">
        {icon}
        {label}
      </span>
      {badge && (
        <span className="text-[9px] px-2 py-0.5 rounded-full bg-[#0F2A43] text-white font-mono">{badge}</span>
      )}
    </button>
  );
}

function ProfileTab({
  avatarUrl,
  avatarInputRef,
  onAvatarChange,
  editablePatient,
  isEditing,
  setIsEditing,
  onSave,
  patientNameRef,
  patientAgeRef,
  patientGenderRef,
  patientPhoneRef,
  scansCount,
  filesCount
}: any) {
  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs">
        <div className="flex flex-col sm:flex-row items-center gap-5">
          <div className="relative shrink-0">
            <div className="w-24 h-24 rounded-3xl overflow-hidden border-2 border-slate-200 bg-slate-100 flex items-center justify-center">
              {avatarUrl ? (
                <img src={avatarUrl} className="w-full h-full object-cover" alt="صورة المريض" />
              ) : (
                <Camera className="w-8 h-8 text-slate-300" />
              )}
            </div>
            <button
              onClick={() => avatarInputRef.current?.click()}
              className="absolute -bottom-1.5 -left-1.5 w-8 h-8 rounded-full bg-[#0FA3A3] text-white flex items-center justify-center shadow-md hover:bg-[#0F8F8F]"
            >
              <Pencil className="w-3.5 h-3.5" />
            </button>
            <input ref={avatarInputRef} type="file" accept="image/*" onChange={onAvatarChange} className="hidden" />
          </div>

          <div className="flex-1 text-center sm:text-right w-full">
            <h2 className="text-lg font-black text-slate-800">{editablePatient.name}</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              {editablePatient.age || "—"} عاماً • {editablePatient.gender || "غير محدد"}
            </p>
            {!avatarUrl && (
              <p className="text-[11px] text-[#0F8F8F] bg-[#0FA3A3]/10 border border-[#0FA3A3]/30 rounded-xl px-3 py-2 mt-3 inline-block">
                أضف صورتك الشخصية لإكمال ملفك الطبي 👆
              </p>
            )}
          </div>

          <div className="flex sm:flex-col gap-2 shrink-0">
            <div className="bg-slate-50 border border-slate-200 rounded-2xl px-4 py-2 text-center">
              <span className="text-[10px] text-slate-500 block font-bold">فحوصات</span>
              <span className="font-mono font-extrabold text-slate-800">{scansCount}</span>
            </div>
            <div className="bg-slate-50 border border-slate-200 rounded-2xl px-4 py-2 text-center">
              <span className="text-[10px] text-slate-500 block font-bold">ملفات</span>
              <span className="font-mono font-extrabold text-slate-800">{filesCount}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-extrabold text-slate-800 text-sm">البيانات الشخصية</h3>
          {isEditing ? (
            <button
              onClick={onSave}
              className="inline-flex items-center gap-1.5 text-xs font-extrabold text-white bg-emerald-600 hover:bg-emerald-700 px-4 py-2 rounded-xl"
            >
              <Check className="w-3.5 h-3.5" /> حفظ
            </button>
          ) : (
            <button
              onClick={() => setIsEditing(true)}
              className="inline-flex items-center gap-1.5 text-xs font-extrabold text-slate-600 bg-slate-100 hover:bg-slate-200 px-4 py-2 rounded-xl"
            >
              <Pencil className="w-3.5 h-3.5" /> تعديل
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Field label="الاسم" defaultValue={editablePatient.name} inputRef={patientNameRef} disabled={!isEditing} />
          <Field
            label="العمر"
            defaultValue={editablePatient.age?.toString() || ""}
            inputRef={patientAgeRef}
            disabled={!isEditing}
            type="number"
          />
          <Field label="الجنس" defaultValue={editablePatient.gender || ""} inputRef={patientGenderRef} disabled={!isEditing} />
          <Field label="الهاتف" defaultValue={editablePatient.phone || ""} inputRef={patientPhoneRef} disabled={!isEditing} />
        </div>
      </div>
    </div>
  );
}

function Field({ label, defaultValue, inputRef, disabled, type = "text" }: any) {
  return (
    <label className="space-y-1.5 text-xs text-slate-500 font-bold block">
      {label}
      <input
        ref={inputRef}
        defaultValue={defaultValue}
        type={type}
        disabled={disabled}
        className={`w-full rounded-2xl border px-4 py-3 text-sm ${
          disabled ? "border-slate-100 bg-slate-50 text-slate-500" : "border-slate-200 bg-white text-slate-800"
        }`}
      />
    </label>
  );
}

function HistoryTab({ files, onOpen, onRemove, isPdf }: any) {
  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs">
      <h3 className="font-extrabold text-slate-800 text-sm mb-4 flex items-center gap-1.5">
        <HistoryIcon className="w-4 h-4 text-slate-400" />
        السجل الطبي الكامل ({files.length})
      </h3>

      {files.length === 0 ? (
        <p className="text-xs text-slate-400 text-center py-10">لا توجد فحوصات أو ملفات مسجلة بعد.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {files.map((scan: MedicalScan) => (
            <div key={scan.id} className="border border-slate-200 rounded-2xl overflow-hidden group">
              <button onClick={() => onOpen(scan)} className="w-full text-right block">
                <div className="h-32 bg-slate-100 relative overflow-hidden">
                  {isPdf(scan.imageUrl) ? (
                    <div className="w-full h-full flex items-center justify-center bg-slate-50">
                      <FileIcon className="w-8 h-8 text-slate-400" />
                    </div>
                  ) : (
                    <img src={scan.imageUrl} className="w-full h-full object-cover" alt="" referrerPolicy="no-referrer" />
                  )}
                  <span className="absolute top-2 right-2 bg-white/95 px-2 py-0.5 rounded-lg text-[9px] font-extrabold text-[#0F8F8F] flex items-center gap-1">
                    {isPdf(scan.imageUrl) ? <FileIcon className="w-3 h-3" /> : <ImageIcon className="w-3 h-3" />}
                    {scan.scanType}
                  </span>
                </div>
                <div className="p-3">
                  <p className="text-xs font-extrabold text-slate-800 truncate">
                    {scan.result?.diagnosis || "ملف غير محلل"}
                  </p>
                  <p className="text-[10px] text-slate-400 mt-1">
                    {new Date(scan.uploadedAt).toLocaleDateString("ar-EG", { month: "short", day: "numeric" })}
                  </p>
                </div>
              </button>
              <div className="flex border-t border-slate-100">
                <button
                  onClick={() => onOpen(scan)}
                  className="flex-1 py-2 text-[10px] font-bold text-slate-600 hover:bg-slate-50 flex items-center justify-center gap-1"
                >
                  <Download className="w-3 h-3" /> عرض / تنزيل
                </button>
                <button
                  onClick={() => onRemove(scan.id)}
                  className="flex-1 py-2 text-[10px] font-bold text-rose-600 hover:bg-rose-50 flex items-center justify-center gap-1 border-r border-slate-100"
                >
                  <Trash2 className="w-3 h-3" /> حذف
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function ScanningPanel({ image, message }: { image?: string; message: string }) {
  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-8 text-center min-h-[480px] flex flex-col justify-center items-center space-y-6 shadow-xs relative overflow-hidden">
      <div className="w-80 h-80 bg-slate-100 rounded-2xl relative overflow-hidden border border-slate-250 shadow-xs">
        <img src={image} className="w-full h-full object-cover opacity-85 grayscale" alt="Scanning Target" referrerPolicy="no-referrer" />
        <div
          className="absolute left-0 w-full h-[3.5px] bg-[#0FA3A3] shadow-[0_0_12px_#0FA3A3] animate-bounce top-0"
          style={{ animationDuration: "2s" }}
        />
        <div className="absolute inset-0 bg-transparent bg-[radial-gradient(ellipse_at_center,rgba(15,163,163,0.1),transparent)]" />
      </div>
      <div className="space-y-2 max-w-md">
        <div className="inline-flex items-center gap-1.5 text-[#0F8F8F] animate-pulse text-xs uppercase font-mono tracking-widest font-extrabold">
          <Activity className="w-4 h-4 animate-spin" />
          <span>Clinical Prediction AI Engine</span>
        </div>
        <h4 className="text-slate-800 font-extrabold text-base">جاري الفحص بواسطة الذكاء الاصطناعي</h4>
        <p className="text-xs text-slate-600 min-h-8 px-4 leading-relaxed font-bold bg-slate-50 p-3 rounded-xl border border-slate-200">
          ⚡ {message}
        </p>
      </div>
    </div>
  );
}

function EmptyScanPanel() {
  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-8 text-center min-h-[480px] flex flex-col justify-center items-center space-y-4 shadow-xs">
      <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center border border-slate-200 text-slate-400 mb-2">
        <Camera className="w-7 h-7" />
      </div>
      <h4 className="text-slate-800 font-extrabold text-base">لا يوجد فحص طبي معروض حالياً</h4>
      <p className="text-slate-600 text-xs max-w-sm leading-relaxed mx-auto font-medium">
        اختر أحد النماذج المقترحة، أو ارفع ملف أشعة أو تحليل من جهازك، ثم شغّل التحليل. يمكنك أيضاً
        فتح دكتورك الشخصي في أي وقت لمناقشة النتيجة.
      </p>
    </div>
  );
}

function ReportPanel({
  scan,
  onPrint,
  onAskDoctor
}: {
  scan: MedicalScan;
  onPrint: () => void;
  onAskDoctor: () => void;
}) {
  return (
    <div className="bg-white border border-slate-250/90 rounded-3xl p-6 shadow-sm relative overflow-hidden print:bg-white print:text-black" id="printable-report">
      <div className="absolute bottom-6 left-6 opacity-[0.03] pointer-events-none text-right">
        <span className="font-black text-7xl font-mono block text-slate-900">DIAGNOSTIC</span>
        <span className="font-black text-7xl font-mono block text-slate-900">AI SYSTEM</span>
      </div>

      <div className="flex items-center justify-between mb-4 print:hidden">
        <button
          onClick={onAskDoctor}
          className="flex items-center gap-1.5 text-xs font-extrabold text-[#0F8F8F] bg-[#0FA3A3]/10 border border-[#0FA3A3]/30 px-3.5 py-2 rounded-xl hover:bg-[#0FA3A3]/20"
        >
          <Bot className="w-3.5 h-3.5" /> اسأل دكتورك الشخصي
        </button>
        <button
          onClick={onPrint}
          className="p-1 px-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs border border-slate-200 flex items-center gap-1.5 font-bold"
        >
          <Printer className="w-3.5 h-3.5 text-slate-500" />
          <span>طباعة التقرير</span>
        </button>
      </div>

      <div className="border-b-2 border-slate-100 pb-4 mb-5 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-center sm:text-right">
          <div className="flex items-center justify-center sm:justify-start gap-2">
            <div className="w-7 h-7 bg-[#0FA3A3]/10 rounded-lg border border-[#0FA3A3]/30 flex items-center justify-center">🩺</div>
            <h4 className="font-black text-slate-850 text-base">مركز التنبؤ الطبي المتكامل</h4>
          </div>
          <p className="text-[10px] text-slate-400 mt-0.5 font-bold">سجل التنسيق الإشعاعي الرقمي للتشخيص المتقدم</p>
        </div>
        <div className="text-center sm:text-left text-xs text-slate-400 font-mono">
          <p className="font-bold text-[#0F8F8F]">ID: {scan.id}</p>
          <p className="mt-1 font-bold">
            التاريخ: {new Date(scan.uploadedAt).toLocaleDateString("ar-EG", { year: "numeric", month: "long", day: "numeric" })}
          </p>
        </div>
      </div>

      {(scan as any).diagnosisSource === "mock" ? (
        <div className="mb-4 flex items-start gap-2 text-[11px] font-bold text-rose-700 bg-rose-50 border border-rose-200 px-3 py-2.5 rounded-xl">
          <span>⚠️</span>
          <span>
            هذا تشخيص <b>تجريبي (Demo)</b> غير حقيقي — لم يتصل النظام بـ Gemini فعلياً (تحقق من
            GEMINI_API_KEY في ملف .env وأعد تشغيل السيرفر).
          </span>
        </div>
      ) : (scan as any).diagnosisSource === "gemini" ? (
        <div className="mb-4 inline-flex items-center gap-1.5 text-[10px] font-extrabold text-[#0F8F8F] bg-[#0FA3A3]/10 border border-[#0FA3A3]/30 px-3 py-1.5 rounded-full">
          <Activity className="w-3 h-3" /> تشخيص حقيقي من Gemini AI
        </div>
      ) : null}

      {scan.latestReview?.status === "approved" ? (
        <div className="mb-4 flex flex-col gap-1 text-[11px] font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-3 py-2.5 rounded-xl">
          <span>تم اعتماد مراجعة الطبيب بواسطة {scan.latestReview.reviewerName}.</span>
          <span>{new Date(scan.latestReview.reviewedAt).toLocaleString("ar-EG")}</span>
        </div>
      ) : (
        <div className="mb-4 flex items-start gap-2 text-[11px] font-bold text-amber-800 bg-amber-50 border border-amber-200 px-3 py-2.5 rounded-xl">
          <span>⚠️</span>
          <span>
            {scan.latestReview?.status === "rejected"
              ? "رفض الطبيب التقييم الأولي. لم يتم اعتماد تشخيص طبيب لهذا الفحص."
              : "هذا تقييم أولي مولّد بالذكاء الاصطناعي ولم يعتمده طبيب بعد."}
          </span>
        </div>
      )}

      {(scan as any).typeMismatchWarning && (
        <div className="mb-4 flex items-start gap-2 text-[11px] font-bold text-amber-700 bg-amber-50 border border-amber-200 px-3 py-2.5 rounded-xl">
          <span>⚠️</span>
          <span>{(scan as any).typeMismatchWarning}</span>
        </div>
      )}

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-200/80 text-xs mb-5">
        <div>
          <span className="text-slate-500 block font-bold">اسم المريض:</span>
          <strong className="text-slate-800 font-extrabold">{scan.patientName}</strong>
        </div>
        <div>
          <span className="text-slate-500 block font-bold">العمر / الجنس:</span>
          <strong className="text-slate-800 font-extrabold">
            {scan.patientAge ?? "غير محدد"} عاماً / {scan.patientGender || "غير محدد"}
          </strong>
        </div>
        <div>
          <span className="text-slate-500 block font-bold">نوع الفحص:</span>
          <strong className="text-slate-800 font-extrabold">{scan.scanType}</strong>
        </div>
        <div>
          <span className="text-slate-500 block font-bold">الطبيب المسؤول:</span>
          <strong className="text-slate-800 font-extrabold">
            {scan.latestReview?.status === "approved" ? scan.latestReview.reviewerName : "لا يوجد تقرير طبي معتمد"}
          </strong>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-5 items-start">
        <div className="md:col-span-2 space-y-2 text-center">
          <div className="w-full h-44 bg-slate-100 rounded-2xl overflow-hidden border border-slate-200 shadow-xs relative">
            <img src={scan.imageUrl} className="w-full h-full object-cover" alt="Pathology scan target" referrerPolicy="no-referrer" />
            <div className="absolute top-2 right-2 bg-white/95 px-2.5 py-0.5 rounded-lg text-[10px] text-[#0F8F8F] border border-[#0FA3A3]/30 font-extrabold font-mono">
              {scan.scanType}
            </div>
          </div>
        </div>

        <div className="md:col-span-3 space-y-4">
          <div>
            <span className="text-[11px] text-slate-400 font-bold block">التقييم الأولي بواسطة الذكاء الاصطناعي:</span>
            <h3 className="font-extrabold text-slate-800 text-lg flex items-center gap-1.5 mt-0.5">
              <Activity className="w-5 h-5 text-[#0FA3A3]" />
              <span>{scan.result?.diagnosis}</span>
            </h3>
          </div>
          {scan.latestReview?.status === "approved" && (
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4">
              <span className="text-[11px] text-emerald-800 font-bold block">التشخيص المعتمد من الطبيب:</span>
              <h3 className="font-extrabold text-slate-800 text-lg mt-1">{scan.latestReview.result.diagnosis}</h3>
              <p className="text-xs text-slate-700 leading-relaxed mt-2">{scan.latestReview.result.reportArabic}</p>
            </div>
          )}

          <div className="grid grid-cols-2 gap-3">
            {scan.result ? <>
              <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-center">
                <span className="text-[10px] text-slate-500 block font-bold">تقدير Gemini غير المعاير:</span>
                <strong className="text-emerald-600 text-base font-extrabold font-mono">{scan.result.confidence}%</strong>
                <div className="w-full bg-slate-200 h-1.5 rounded mt-1.5 overflow-hidden">
                  <div className="bg-emerald-600 h-full rounded" style={{ width: `${scan.result.confidence}%` }} />
                </div>
              </div>
              <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-center flex flex-col justify-center items-center">
                <span className="text-[10px] text-slate-500 block font-bold">مستوى الخطورة الذي قدّره النموذج:</span>
                <span
                  className={`inline-block text-[10px] font-extrabold px-3 py-1 rounded-full mt-1.5 ${
                    scan.result.severity === Severity.CRITICAL
                      ? "bg-rose-50 text-rose-600 border border-rose-100"
                      : scan.result.severity === Severity.MODERATE
                      ? "bg-amber-50 text-amber-700 border border-amber-100"
                      : scan.result.severity === Severity.MILD
                      ? "bg-blue-50 text-blue-600 border border-blue-100"
                      : "bg-emerald-50 text-emerald-600 border border-emerald-100"
                  }`}
                >
                  {scan.result.severity === Severity.CRITICAL
                    ? "حرج / خطير"
                    : scan.result.severity === Severity.MODERATE
                    ? "متوسط الاستقرار"
                    : scan.result.severity === Severity.MILD
                    ? "خفيف / بسيط"
                    : "سليم (Normal)"}
                </span>
              </div>
            </> : <div className="col-span-2 p-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-center text-slate-500">لم يُحلل الملف</div>}
          </div>
        </div>
      </div>

      <div className="mt-5 space-y-4 pt-4 border-t border-slate-100">
        <div>
          <h5 className="font-extrabold text-slate-800 text-xs mb-1.5">📖 التقييم الأولي للذكاء الاصطناعي (غير معتمد):</h5>
          <p className="text-slate-650 text-xs leading-relaxed pr-2">{scan.result?.reportArabic || "لا توجد نتيجة تحليل لهذا الملف."}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <h5 className="font-extrabold text-slate-800 text-xs mb-1.5">🔬 الملاحظات الهيكلية التفصيلية:</h5>
            <ul className="text-slate-600 text-xs space-y-1.5 pr-1 border-r border-slate-200">
              {scan.result?.findings.map((f, i) => (
                <li key={i} className="flex items-center gap-1.5 font-medium">
                  <span className="w-1.5 h-1.5 bg-[#0FA3A3] rounded-full shrink-0" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h5 className="font-extrabold text-slate-800 text-xs mb-1.5">🛡️ التوصيات الوقائية والعلاجية:</h5>
            <ul className="text-slate-600 text-xs space-y-1.5 pr-1 border-r border-slate-200">
              {scan.result?.recommendations.map((r, i) => (
                <li key={i} className="flex items-center gap-1.5 font-medium">
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full shrink-0" />
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-4 border-t border-dashed border-slate-250 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-right">
            <span className="text-[10px] text-slate-400 font-bold">التخصص الطبي الموصى بالمتابعة معه سريعاً:</span>
            <strong className="text-[#0F8F8F] font-extrabold block text-sm">{scan.result?.recommendedSpecialty || "غير متاح"}</strong>
          </div>
          {scan.latestReview?.status === "approved" && (
          <div className="flex items-center gap-3">
            <div className="text-center text-xs">
              <span className="text-[9px] text-slate-400 font-bold block">مراجعة الطبيب</span>
              <span className="text-[10px] text-slate-600 font-bold">{scan.latestReview.reviewerName}</span>
            </div>
            <div className="w-14 h-14 bg-[#0FA3A3]/10 rounded-full border-2 border-dashed border-[#0FA3A3]/50 flex flex-col items-center justify-center text-[9px] text-[#0F8F8F] font-bold leading-tight rotate-12 select-none">
              <span className="text-[7px]">مراجعة</span>
              <span>طبيب</span>
              <span className="text-[7px]">✓ REVIEWED</span>
            </div>
          </div>
          )}
        </div>
      </div>
    </div>
  );
}
````

## File: graduation-project-main/src/components/VoiceCallModal.tsx
````typescript
import React, { useState, useRef, useEffect } from "react";
import { Mic, Square, Loader2, PhoneCall, Volume2 } from "lucide-react";
import { VoiceCallRecord } from "../types";

interface VoiceCallModalProps {
  isOpen: boolean;
  onClose: () => void;
  patientId: string;
  doctorId: string;
  onCallComplete: (record: VoiceCallRecord) => void;
}

export default function VoiceCallModal({ isOpen, onClose, patientId, doctorId, onCallComplete }: VoiceCallModalProps) {
  const [isRecording, setIsRecording] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<BlobPart[]>([]);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isOpen) {
      stopRecording();
      setIsProcessing(false);
      setRecordingTime(0);
    }
  }, [isOpen]);

  useEffect(() => {
    if (isRecording) {
      timerRef.current = window.setInterval(() => {
        setRecordingTime((prev) => prev + 1);
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isRecording]);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      chunksRef.current = [];

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) {
          chunksRef.current.push(e.data);
        }
      };

      mediaRecorder.onstop = async () => {
        const audioBlob = new Blob(chunksRef.current, { type: "audio/webm" });
        await processAudio(audioBlob);
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorder.start();
      setIsRecording(true);
    } catch (err) {
      console.error("Error accessing microphone:", err);
      alert("تعذر الوصول إلى الميكروفون. يرجى السماح بصلاحيات التسجيل.");
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      setIsProcessing(true);
    }
  };

  const processAudio = (blob: Blob) => {
    return new Promise<void>((resolve) => {
      const reader = new FileReader();
      reader.readAsDataURL(blob);
      reader.onloadend = async () => {
        const base64Audio = reader.result as string;
        try {
          const res = await fetch("/api/calls", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              patientId,
              doctorId,
              audioData: base64Audio
            })
          });

          if (!res.ok) throw new Error("فشل معالجة المكالمة");

          const record: VoiceCallRecord = await res.json();
          onCallComplete(record);
          onClose();
        } catch (err) {
          console.error(err);
          alert("تعذر معالجة المقطع الصوتي");
          setIsProcessing(false);
        }
        resolve();
      };
    });
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, "0");
    const s = (seconds % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm" dir="rtl">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden relative border border-slate-200">

        {/* Header */}
        <div className="bg-gradient-to-l from-teal-500 to-sky-500 p-5 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/4"></div>
          <PhoneCall className="w-10 h-10 text-white mx-auto mb-2 drop-shadow-md" />
          <h2 className="text-xl font-bold text-white relative z-10">مكالمة تشخيصية مباشرة</h2>
          <p className="text-teal-50 text-sm opacity-90 mt-1 relative z-10">الذكاء الاصطناعي يستمع للتشخيص</p>
        </div>

        {/* Body */}
        <div className="p-8 text-center space-y-6">

          {isProcessing ? (
            <div className="flex flex-col items-center justify-center space-y-4 py-6">
              <div className="relative">
                <Loader2 className="w-12 h-12 text-teal-500 animate-spin" />
                <div className="absolute inset-0 bg-teal-400 blur-xl opacity-30 rounded-full"></div>
              </div>
              <p className="text-slate-600 font-medium">جاري معالجة الصوت وتوليد التفريغ النصي...</p>
              <p className="text-xs text-slate-400">Gemini 1.5 Flash يقوم بتحليل المحادثة</p>
            </div>
          ) : (
            <>
              {/* Visualizer Mock */}
              <div className="flex justify-center items-end gap-1 h-16 my-4">
                {[...Array(12)].map((_, i) => (
                  <div
                    key={i}
                    className={`w-2 rounded-t-sm ${isRecording ? 'bg-teal-400 animate-pulse' : 'bg-slate-200'}`}
                    style={{
                      height: isRecording ? `${Math.max(10, Math.random() * 100)}%` : '10%',
                      animationDelay: `${i * 0.1}s`,
                      animationDuration: '0.5s'
                    }}
                  ></div>
                ))}
              </div>

              <div className="text-3xl font-mono text-slate-800 tracking-wider">
                {formatTime(recordingTime)}
              </div>

              {isRecording ? (
                <button
                  onClick={stopRecording}
                  className="w-full flex items-center justify-center gap-2 py-3.5 bg-rose-50 hover:bg-rose-100 text-rose-600 font-bold rounded-xl transition-all border border-rose-200 shadow-sm"
                >
                  <Square className="w-5 h-5 fill-current" />
                  إنهاء المكالمة ومعالجة التسجيل
                </button>
              ) : (
                <button
                  onClick={startRecording}
                  className="w-full flex items-center justify-center gap-2 py-3.5 bg-linear-to-r from-teal-500 to-sky-500 hover:from-teal-600 hover:to-sky-600 text-white font-bold rounded-xl shadow-md transition-transform active:scale-95"
                >
                  <Mic className="w-5 h-5" />
                  بدء تسجيل المحادثة
                </button>
              )}
            </>
          )}

          {!isProcessing && !isRecording && (
            <button
              onClick={onClose}
              className="text-slate-500 hover:text-slate-700 text-sm font-medium transition-colors"
            >
              إلغاء وإغلاق
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
````

## File: graduation-project-main/src/hooks/useLiveCall.ts
````typescript
import { useCallback, useEffect, useRef, useState } from "react";
import { getSocket } from "../lib/socket";

export type CallType = "audio" | "video";
export type CallStatus = "idle" | "outgoing" | "incoming" | "connecting" | "active" | "ended";

export interface IncomingCallInfo {
  fromUserId: string;
  fromName: string;
  callType: CallType;
}

// Public STUN servers by default. Optionally add a TURN server via .env:
//   VITE_TURN_URL=stun:your-turn.example.com:3478  (or turn:...)
//   VITE_TURN_USERNAME=your_username
//   VITE_TURN_CREDENTIAL=your_credential
// When TURN vars are absent, the app falls back to STUN-only (works on most networks).
const ICE_SERVERS: RTCIceServer[] = [
  { urls: "stun:stun.l.google.com:19302" },
  { urls: "stun:stun1.l.google.com:19302" }
];

const turnUrl =
  (typeof import.meta !== "undefined" && (import.meta as any).env?.VITE_TURN_URL) || "";
const turnUsername =
  (typeof import.meta !== "undefined" && (import.meta as any).env?.VITE_TURN_USERNAME) || "";
const turnCredential =
  (typeof import.meta !== "undefined" && (import.meta as any).env?.VITE_TURN_CREDENTIAL) || "";

if (turnUrl) {
  ICE_SERVERS.push({
    urls: turnUrl,
    ...(turnUsername ? { username: turnUsername } : {}),
    ...(turnCredential ? { credential: turnCredential } : {})
  });
}

export function useLiveCall() {
  const [status, setStatus] = useState<CallStatus>("idle");
  const [callType, setCallType] = useState<CallType>("audio");
  const [remoteName, setRemoteName] = useState<string>("");
  const [incomingCall, setIncomingCall] = useState<IncomingCallInfo | null>(null);
  const [muted, setMuted] = useState(false);
  const [cameraOff, setCameraOff] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const localVideoRef = useRef<HTMLVideoElement | null>(null);
  const remoteVideoRef = useRef<HTMLVideoElement | null>(null);
  const remoteAudioRef = useRef<HTMLAudioElement | null>(null);

  const pcRef = useRef<RTCPeerConnection | null>(null);
  const localStreamRef = useRef<MediaStream | null>(null);
  const otherUserIdRef = useRef<string>("");
  const pendingCandidatesRef = useRef<RTCIceCandidateInit[]>([]);

  const socket = getSocket();

  const cleanup = useCallback(() => {
    pcRef.current?.close();
    pcRef.current = null;
    localStreamRef.current?.getTracks().forEach((t) => t.stop());
    localStreamRef.current = null;
    pendingCandidatesRef.current = [];
    otherUserIdRef.current = "";
    setStatus("idle");
    setIncomingCall(null);
    setMuted(false);
    setCameraOff(false);
    if (localVideoRef.current) localVideoRef.current.srcObject = null;
    if (remoteVideoRef.current) remoteVideoRef.current.srcObject = null;
    if (remoteAudioRef.current) remoteAudioRef.current.srcObject = null;
  }, []);

  const createPeerConnection = useCallback(
    (otherUserId: string) => {
      const pc = new RTCPeerConnection({ iceServers: ICE_SERVERS });

      pc.onicecandidate = (event) => {
        if (event.candidate) {
          socket.emit("call:ice-candidate", {
            toUserId: otherUserId,
            candidate: event.candidate
          });
        }
      };

      pc.ontrack = (event) => {
        const [stream] = event.streams;
        if (callType === "video" && remoteVideoRef.current) {
          remoteVideoRef.current.srcObject = stream;
        } else if (remoteAudioRef.current) {
          remoteAudioRef.current.srcObject = stream;
        }
        setStatus("active");
      };

      pc.onconnectionstatechange = () => {
        if (pc.connectionState === "failed" || pc.connectionState === "disconnected") {
          setErrorMsg("انقطع الاتصال، حاول مرة أخرى.");
          cleanup();
        }
      };

      pcRef.current = pc;
      return pc;
    },
    [callType, cleanup, socket]
  );

  const attachLocalStream = useCallback(async (type: CallType) => {
    const stream = await navigator.mediaDevices.getUserMedia({
      audio: true,
      video: type === "video"
    });
    localStreamRef.current = stream;
    if (localVideoRef.current && type === "video") {
      localVideoRef.current.srcObject = stream;
    }
    return stream;
  }, []);

  // ---------------- Outgoing call ----------------
  const startCall = useCallback(
    async (toUserId: string, toName: string, type: CallType) => {
      try {
        setErrorMsg(null);
        setCallType(type);
        setRemoteName(toName);
        otherUserIdRef.current = toUserId;
        setStatus("outgoing");
        await attachLocalStream(type);
        socket.emit("call:invite", { toUserId, callType: type });
      } catch (err) {
        setErrorMsg("تعذر الوصول إلى الميكروفون/الكاميرا. تحقق من الصلاحيات.");
        cleanup();
      }
    },
    [attachLocalStream, cleanup, socket]
  );

  // ---------------- Incoming call ----------------
  const acceptCall = useCallback(async () => {
    if (!incomingCall) return;
    try {
      setErrorMsg(null);
      const { fromUserId, fromName, callType: type } = incomingCall;
      setCallType(type);
      setRemoteName(fromName);
      otherUserIdRef.current = fromUserId;
      setStatus("connecting");
      await attachLocalStream(type);
      createPeerConnection(fromUserId);
      socket.emit("call:accept", { toUserId: fromUserId });
      setIncomingCall(null);
    } catch (err) {
      setErrorMsg("تعذر الوصول إلى الميكروفون/الكاميرا. تحقق من الصلاحيات.");
      cleanup();
    }
  }, [attachLocalStream, cleanup, createPeerConnection, incomingCall, socket]);

  const rejectCall = useCallback(() => {
    if (!incomingCall) return;
    socket.emit("call:reject", { toUserId: incomingCall.fromUserId });
    setIncomingCall(null);
    setStatus("idle");
  }, [incomingCall, socket]);

  const endCall = useCallback(() => {
    if (otherUserIdRef.current) {
      socket.emit("call:end", { toUserId: otherUserIdRef.current });
    }
    cleanup();
  }, [cleanup, socket]);

  const toggleMute = useCallback(() => {
    const stream = localStreamRef.current;
    if (!stream) return;
    const nextMuted = !muted;
    stream.getAudioTracks().forEach((t) => (t.enabled = !nextMuted));
    setMuted(nextMuted);
  }, [muted]);

  const toggleCamera = useCallback(() => {
    const stream = localStreamRef.current;
    if (!stream) return;
    const nextOff = !cameraOff;
    stream.getVideoTracks().forEach((t) => (t.enabled = !nextOff));
    setCameraOff(nextOff);
  }, [cameraOff]);

  // ---------------- Socket event wiring ----------------
  useEffect(() => {
    const onIncoming = (payload: IncomingCallInfo) => {
      setIncomingCall(payload);
      setStatus("incoming");
    };

    const onAccepted = async (payload: { fromUserId: string }) => {
      // We are the original caller; the callee accepted — now send the SDP offer.
      const pc = createPeerConnection(payload.fromUserId);
      const stream = localStreamRef.current;
      stream?.getTracks().forEach((track) => pc.addTrack(track, stream));
      setStatus("connecting");

      const offer = await pc.createOffer();
      await pc.setLocalDescription(offer);
      socket.emit("call:offer", { toUserId: payload.fromUserId, sdp: offer });
    };

    const onRejected = () => {
      setErrorMsg("المكالمة تم رفضها.");
      cleanup();
    };

    const onOffer = async (payload: { fromUserId: string; sdp: RTCSessionDescriptionInit }) => {
      const pc = pcRef.current;
      if (!pc) return;
      await pc.setRemoteDescription(new RTCSessionDescription(payload.sdp));

      const stream = localStreamRef.current;
      stream?.getTracks().forEach((track) => pc.addTrack(track, stream));

      const answer = await pc.createAnswer();
      await pc.setLocalDescription(answer);
      socket.emit("call:answer", { toUserId: payload.fromUserId, sdp: answer });

      for (const candidate of pendingCandidatesRef.current) {
        await pc.addIceCandidate(new RTCIceCandidate(candidate));
      }
      pendingCandidatesRef.current = [];
    };

    const onAnswer = async (payload: { sdp: RTCSessionDescriptionInit }) => {
      const pc = pcRef.current;
      if (!pc) return;
      await pc.setRemoteDescription(new RTCSessionDescription(payload.sdp));
      for (const candidate of pendingCandidatesRef.current) {
        await pc.addIceCandidate(new RTCIceCandidate(candidate));
      }
      pendingCandidatesRef.current = [];
    };

    const onIceCandidate = async (payload: { candidate: RTCIceCandidateInit }) => {
      const pc = pcRef.current;
      if (pc && pc.remoteDescription) {
        await pc.addIceCandidate(new RTCIceCandidate(payload.candidate));
      } else {
        pendingCandidatesRef.current.push(payload.candidate);
      }
    };

    const onEnd = () => {
      cleanup();
    };
    const onCallError = (payload: { message?: string }) => {
      cleanup();
      setErrorMsg(payload.message || "تعذر إكمال المكالمة.");
    };

    socket.on("call:incoming", onIncoming);
    socket.on("call:accepted", onAccepted);
    socket.on("call:rejected", onRejected);
    socket.on("call:offer", onOffer);
    socket.on("call:answer", onAnswer);
    socket.on("call:ice-candidate", onIceCandidate);
    socket.on("call:end", onEnd);
    socket.on("call:error", onCallError);

    return () => {
      socket.off("call:incoming", onIncoming);
      socket.off("call:accepted", onAccepted);
      socket.off("call:rejected", onRejected);
      socket.off("call:offer", onOffer);
      socket.off("call:answer", onAnswer);
      socket.off("call:ice-candidate", onIceCandidate);
      socket.off("call:end", onEnd);
      socket.off("call:error", onCallError);
    };
  }, [cleanup, createPeerConnection, socket]);

  return {
    status,
    callType,
    remoteName,
    incomingCall,
    muted,
    cameraOff,
    errorMsg,
    localVideoRef,
    remoteVideoRef,
    remoteAudioRef,
    startCall,
    acceptCall,
    rejectCall,
    endCall,
    toggleMute,
    toggleCamera
  };
}
````

## File: graduation-project-main/src/hooks/useNotifications.ts
````typescript
import { useState, useEffect, useRef, useCallback } from "react";
import type { Socket } from "socket.io-client";
import { User } from "../types";
import { getSocket, setSocketAuthToken } from "../lib/socket";

export interface Notification {
  id: string;
  recipient: "patient" | "doctor";
  recipientId: string;
  type: "upload" | "approval" | "verification" | "general";
  title: string;
  message: string;
  relatedEntity?: string;
  relatedId?: string;
  read: boolean;
  createdAt: string;
  dedupeKey?: string;
}

export interface UseNotificationsReturn {
  notifications: Notification[];
  unreadCount: number;
  loading: boolean;
  error: string | null;
  markAsRead: (notificationId: string) => Promise<boolean>;
  markAllAsRead: () => Promise<void>;
  refreshNotifications: () => Promise<void>;
  filteredNotifications: (type?: string, onlyUnread?: boolean) => Notification[];
}

export function useNotifications({ user }: { user: User | null }): UseNotificationsReturn {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const socketRef = useRef<Socket | null>(null);
  const mountedRef = useRef(true);

  // Initial fetch of notifications via REST API
  const loadNotifications = useCallback(async () => {
    if (!user) {
      setNotifications([]);
      setUnreadCount(0);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      const token = localStorage.getItem("med_token");
      const response = await fetch(`/api/notifications`, {
        headers: {
          Authorization: `Bearer ${token || ""}`,
        },
      });

      if (!response.ok) throw new Error("فشل تحميل الإشعارات");

      const data = await response.json();
      // Normalize to our Notification interface
      const normalized: Notification[] = data.map((n: any) => ({
        id: n.id,
        recipient: n.recipient,
        recipientId: n.recipientId,
        type: n.type || "general",
        title: n.title || "",
        message: n.message || "",
        relatedEntity: n.relatedEntity,
        relatedId: n.relatedId,
        read: n.read || false,
        createdAt: n.createdAt || new Date().toISOString(),
        dedupeKey: n.dedupeKey,
      }));

      setNotifications(normalized);
      updateUnreadCount(normalized);
    } catch (err: any) {
      setError(err.message || "حدث خطأ أثناء تحميل الإشعارات");
      setNotifications([]);
      setUnreadCount(0);
    } finally {
      setLoading(false);
      if (mountedRef.current) {
        // Set up Socket.IO only after initial load
        setupSocketListener();
      }
    }
  }, [user]);

  // Update unread count from notification list
  const updateUnreadCount = useCallback((notifList: Notification[]) => {
    const count = notifList.filter((n) => !n.read).length;
    setUnreadCount(count);
  }, []);

  // Setup Socket.IO listener for real-time updates
  const setupSocketListener = useCallback(() => {
    if (!user) return;

    const socket = getSocket();
    socketRef.current = socket;

    // Listen for new notifications - clean up first to avoid duplicates
    socket.off("notification:new");
    socket.on("notification:new", (record: any) => {
      try {
        const notif: Notification = {
          id: record.id,
          recipient: record.recipient,
          recipientId: record.recipientId,
          type: record.type || "general",
          title: record.title || "",
          message: record.message || "",
          relatedEntity: record.relatedEntity,
          relatedId: record.relatedId,
          read: record.read || false,
          createdAt: record.createdAt || new Date().toISOString(),
          dedupeKey: record.dedupeKey,
        };

        // Avoid duplicates and update state using functional update
        setNotifications((prev) => {
          const alreadyExists = prev.some((n) => n.dedupeKey === notif.dedupeKey);
          if (!alreadyExists) {
            const newList = [notif, ...prev];
            updateUnreadCount(newList);
            return newList;
          }
          return prev;
        });
      } catch (err) {
        console.error("Error processing notification:new:", err);
      }
    });

    // Listen for notification:read confirmation from Socket.IO
    socket.off("notification:read:confirm");
    socket.on("notification:read:confirm", (data: { id: string; read: boolean }) => {
      try {
        setNotifications((prev) => {
          const updated = prev.map((n) => (n.id === data.id ? { ...n, read: data.read } : n));
          setUnreadCount(updated.filter((n) => !n.read).length);
          return updated;
        });
      } catch (err) {
        console.error("Error processing notification:read:confirm:", err);
      }
    });
  }, []);

  // Mark a single notification as read (via Socket.IO then REST fallback)
  const markAsRead = useCallback(async (notificationId: string): Promise<boolean> => {
    if (!user) return false;

    // First try Socket.IO
    const socket = getSocket();
    socket.emit("notification:read", notificationId);

    // Also update via REST API for persistence
    try {
      const token = localStorage.getItem("med_token");
      const response = await fetch(`/api/notifications/${notificationId}/read`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token || ""}`,
        },
      });

      if (!response.ok) throw new Error("فشل تحديث حالة الإشعار");

      const data = await response.json();
      // Update local state
      setNotifications((prev) =>
        prev.map((n) =>
          n.id === notificationId ? { ...n, read: true } : n
        )
      );
      // Recalculate unread count from updated state
      setNotifications((prev) => {
        const updated = prev.map((n) =>
          n.id === notificationId ? { ...n, read: true } : n
        );
        setUnreadCount(updated.filter((n) => !n.read).length);
        return updated;
      });
      return true;
    } catch (err: any) {
      console.error("Error marking notification as read:", err);
      return false;
    }
  }, [user, updateUnreadCount]);

  // Mark all notifications as read
  const markAllAsRead = useCallback(async () => {
    if (!user) return;

    try {
      const token = localStorage.getItem("med_token");
      const response = await fetch(`/api/notifications/mark-all-read`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token || ""}`,
        },
      });

      if (!response.ok) throw new Error("فشل تحديث الإشعارات");

      // Update local state - mark all as read
      setNotifications((prev) =>
        prev.map((n) => ({ ...n, read: true }))
      );
      setUnreadCount(0);
    } catch (err: any) {
      console.error("Error marking all notifications as read:", err);
      throw err;
    }
  }, [user]);

  // Refresh notifications from API (useful after reconnect)
  const refreshNotifications = useCallback(async () => {
    await loadNotifications();
  }, [loadNotifications]);

  // Filter notifications by type and/or read status
  const filteredNotifications = useCallback(((
    type?: string,
    onlyUnread = false
  ) => {
    const list = onlyUnread
      ? notifications.filter((n) => !n.read)
      : notifications;
    return type ? list.filter((n) => n.type === type) : list;
  }), [notifications]);

  // Effect: load notifications on mount
  useEffect(() => {
    loadNotifications();
  }, [loadNotifications]);

  // Effect: cleanup Socket.IO listeners on unmount
  useEffect(() => {
    return () => {
      mountedRef.current = false;
      const socket = socketRef.current;
      if (socket) {
        socket.off("notification:new");
        socket.off("notification:read:confirm");
      }
    };
  }, []);

  return {
    notifications,
    unreadCount,
    loading,
    error,
    markAsRead,
    markAllAsRead,
    refreshNotifications,
    filteredNotifications,
  };
}
````

## File: graduation-project-main/src/lib/socket.ts
````typescript
import { io, Socket } from "socket.io-client";

let socket: Socket | null = null;
let configuredToken: string | null = null;

export function setSocketAuthToken(token: string | null): void {
  if (configuredToken === token) return;
  configuredToken = token;
  if (!socket) return;

  socket.disconnect();
  socket.auth = token ? { token } : {};
  if (token) socket.connect();
}

export function getSocket(): Socket {
  if (!socket) {
    const token = localStorage.getItem("med_token");
    configuredToken = token;
    socket = io({ autoConnect: !!token, auth: token ? { token } : {} });
  } else {
    const token = localStorage.getItem("med_token");
    if (configuredToken !== token) setSocketAuthToken(token);
  }
  return socket;
}
````

## File: graduation-project-main/src/lib/speech-recognition.ts
````typescript
export interface SpeechRecognitionAlternativeLike {
  transcript: string;
}

export interface SpeechRecognitionResultLike {
  isFinal: boolean;
  readonly [index: number]: SpeechRecognitionAlternativeLike;
}

export interface SpeechRecognitionEventLike {
  resultIndex: number;
  readonly results: ArrayLike<SpeechRecognitionResultLike>;
}

export interface SpeechRecognitionLike {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onstart: (() => void) | null;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
  start(): void;
  stop(): void;
  abort(): void;
}

export interface SpeechRecognitionWindow extends Window {
  SpeechRecognition?: new () => SpeechRecognitionLike;
  webkitSpeechRecognition?: new () => SpeechRecognitionLike;
}

export interface SpeechRecognitionCallbacks {
  onStart: () => void;
  onTranscript: (text: string) => void;
  onError: (error: string) => void;
  onEnd: () => void;
}

export function createSpeechRecognition(
  browser: SpeechRecognitionWindow,
  language: string,
  callbacks: SpeechRecognitionCallbacks
): SpeechRecognitionLike | null {
  const Recognition = browser.SpeechRecognition || browser.webkitSpeechRecognition;
  if (!Recognition) return null;

  const recognition = new Recognition();
  recognition.lang = language;
  recognition.continuous = true;
  recognition.interimResults = true;
  recognition.onstart = callbacks.onStart;
  recognition.onresult = event => {
    const transcripts: string[] = [];
    for (let index = event.resultIndex; index < event.results.length; index += 1) {
      if (event.results[index].isFinal) transcripts.push(event.results[index][0].transcript);
    }
    const transcript = transcripts.join(" ");
    if (transcript.trim()) callbacks.onTranscript(transcript.trim());
  };
  recognition.onerror = event => callbacks.onError(event.error);
  recognition.onend = callbacks.onEnd;
  return recognition;
}
````

## File: graduation-project-main/src/security/access-control.ts
````typescript
export interface AccessActor {
  id: string;
  role: string;
}

export interface PatientAccessRecord {
  id: string;
  assignedDoctorIds?: readonly string[];
}

export interface CallAccessRecord {
  patientId: string;
  doctorId: string;
}

export function canAccessPatient(actor: AccessActor, patient: PatientAccessRecord): boolean {
  if (actor.role === "admin") return true;
  if (actor.role === "patient") return actor.id === patient.id;
  return actor.role === "doctor" && (patient.assignedDoctorIds || []).includes(actor.id);
}

export function canAccessCall(
  actor: AccessActor,
  call: CallAccessRecord,
  patient: PatientAccessRecord
): boolean {
  if (actor.role === "admin") return true;
  if (actor.role === "patient") return actor.id === call.patientId && actor.id === patient.id;
  return actor.role === "doctor" &&
    call.doctorId === actor.id &&
    canAccessPatient(actor, patient);
}
````

## File: graduation-project-main/src/security/auth-config.ts
````typescript
import { randomBytes } from "node:crypto";

const REJECTED_SECRETS = new Set([
  "development-medical-ai-secret-change-in-production",
  "secret",
  "change-me",
  "your-secret-key",
  "my_jwt_secret"
]);

export function isStrongJwtSecret(secret: string): boolean {
  const normalized = secret.trim();
  return Buffer.byteLength(normalized, "utf8") >= 32 &&
    !REJECTED_SECRETS.has(normalized.toLowerCase()) &&
    !/^([a-z0-9])\1+$/i.test(normalized);
}

export function resolveJwtSecret(secret: string | undefined, isProduction: boolean): string {
  const normalized = secret?.trim() || "";
  if (isProduction && !isStrongJwtSecret(normalized)) {
    throw new Error("Production requires a strong JWT_SECRET of at least 32 bytes.");
  }
  return normalized || randomBytes(32).toString("hex");
}

export function resolveDemoEnabled(setting: string | undefined, isProduction: boolean): boolean {
  return !isProduction && (setting === undefined || setting === "true");
}
````

## File: graduation-project-main/src/security/diagnosis-review.ts
````typescript
import type { DiagnosticResult } from "../types";

export type DiagnosisReviewStatus = "approved" | "rejected";

export interface DiagnosisReview {
  id: string;
  scanId: string;
  patientId: string;
  reviewerId: string;
  reviewerName: string;
  status: DiagnosisReviewStatus;
  result: DiagnosticResult;
  reviewedAt: string;
}

export function attachDiagnosisReviews<T extends { id: string; approvalStatus?: string }>(
  scan: T,
  reviews: DiagnosisReview[]
): T & {
  approvalStatus: DiagnosisReviewStatus | "pending";
  latestReview?: DiagnosisReview;
  diagnosisReviews: DiagnosisReview[];
} {
  const history = [...reviews]
    .filter(review => review.scanId === scan.id)
    .sort((a, b) => b.reviewedAt.localeCompare(a.reviewedAt));
  const latestReview = history[0];
  return {
    ...scan,
    approvalStatus: latestReview?.status || "pending",
    latestReview,
    diagnosisReviews: history
  };
}
````

## File: graduation-project-main/src/security/gemini-analysis.ts
````typescript
import { Severity, type DiagnosticResult } from "../types";

export interface GeminiAnalysis {
  detectedType: "XRAY" | "CT" | "MRI" | "LAB_ANALYSIS" | "UNKNOWN";
  result: DiagnosticResult;
}

function normalizeSeverity(value: unknown): Severity | null {
  if (typeof value !== "string") return null;
  const normalized = value.trim().toUpperCase();
  if (normalized === "NORMAL") return Severity.NORMAL;
  if (normalized === "MILD") return Severity.MILD;
  if (normalized === "MODERATE") return Severity.MODERATE;
  if (normalized === "CRITICAL") return Severity.CRITICAL;
  if (Object.values(Severity).includes(value as Severity)) return value as Severity;
  return null;
}

export function parseGeminiAnalysis(text: string): GeminiAnalysis {
  const trimmedText = text.trim();
  const fencedJson = trimmedText.match(/^```(?:json)?\s*([\s\S]*?)\s*```$/i);
  const normalizedText = (fencedJson?.[1] || trimmedText)
    .replace(/^\uFEFF/, "")
    .trim();

  let parsed: Record<string, unknown>;
  try {
    parsed = JSON.parse(normalizedText) as Record<string, unknown>;
  } catch {
    const jsonObject = normalizedText.match(/\{[\s\S]*\}/);
    if (!jsonObject) throw new Error("Gemini returned no valid JSON analysis.");
    parsed = JSON.parse(jsonObject[0]) as Record<string, unknown>;
  }
  const detectedType = typeof parsed.detectedType === "string"
    ? parsed.detectedType.trim().toUpperCase()
    : parsed.detectedType;
  const confidence = parsed.confidence;
  const normalConfidence = parsed.normalConfidence;
  const severity = normalizeSeverity(parsed.severity);

  if (detectedType === "UNKNOWN") {
    return {
      detectedType: "UNKNOWN",
      result: {
        diagnosis: "",
        confidence: 0,
        normalConfidence: 0,
        reportArabic: "",
        findings: [],
        recommendedSpecialty: "",
        severity: Severity.NORMAL,
        recommendations: []
      }
    };
  }

  if (
    (detectedType !== "XRAY" && detectedType !== "CT" && detectedType !== "MRI" &&
      detectedType !== "LAB_ANALYSIS" && detectedType !== "UNKNOWN") ||
    typeof parsed.diagnosis !== "string" || !parsed.diagnosis.trim() ||
    typeof parsed.reportArabic !== "string" || !parsed.reportArabic.trim() ||
    typeof confidence !== "number" || !Number.isFinite(confidence) || confidence < 0 || confidence > 100 ||
    typeof normalConfidence !== "number" || !Number.isFinite(normalConfidence) ||
      normalConfidence < 0 || normalConfidence > 100 || confidence + normalConfidence > 100 ||
    typeof parsed.recommendedSpecialty !== "string" || !parsed.recommendedSpecialty.trim() ||
    !severity ||
    !Array.isArray(parsed.findings) || !parsed.findings.every(item => typeof item === "string") ||
    !Array.isArray(parsed.recommendations) || !parsed.recommendations.every(item => typeof item === "string")
  ) {
    throw new Error("Gemini returned an incomplete or invalid analysis.");
  }

  return {
    detectedType,
    result: {
      diagnosis: parsed.diagnosis.trim(),
      confidence,
      normalConfidence,
      reportArabic: parsed.reportArabic.trim(),
      findings: parsed.findings,
      recommendedSpecialty: parsed.recommendedSpecialty.trim(),
      severity,
      recommendations: parsed.recommendations
    }
  };
}
````

## File: graduation-project-main/src/App.tsx
````typescript
import { useState, useEffect, lazy, Suspense } from "react";
import { User, UserRole } from "./types";
import { getSocket, setSocketAuthToken } from "./lib/socket";
const Auth = lazy(() => import("./components/Auth"));
const DoctorDashboard = lazy(() => import("./components/DoctorDashboard"));
const PatientView = lazy(() => import("./components/PatientView"));
const AdminPanel = lazy(() => import("./components/AdminPanel"));
import { Activity, LogOut, User as UserIcon, ShieldAlert, Sparkles, Stethoscope } from "lucide-react";

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"dashboard">("dashboard");

  // Load existing session on boot
  useEffect(() => {
    const savedUser = localStorage.getItem("med_user");
    const savedToken = localStorage.getItem("med_token");
    if (savedUser && savedToken) {
      try {
        const parsedUser = JSON.parse(savedUser) as User;
        setUser(parsedUser);
        setToken(savedToken);
        fetch("/api/auth/me")
          .then(async response => {
            if (!response.ok) return;
            const currentUser = await response.json() as User;
            setUser(currentUser);
            localStorage.setItem("med_user", JSON.stringify(currentUser));
          })
          .catch(error => console.error("Could not refresh the signed-in user profile:", error));
      } catch (err) {
        localStorage.clear();
      }
    }
  }, []);

  useEffect(() => {
    if (!user || user.role !== UserRole.DOCTOR || !token) return;
    const socket = getSocket();
    const refreshDoctorProfile = async () => {
      try {
        const response = await fetch("/api/auth/me");
        if (!response.ok) throw new Error("تعذر تحديث حالة اعتماد الطبيب.");
        const currentUser = await response.json() as User;
        setUser(currentUser);
        localStorage.setItem("med_user", JSON.stringify(currentUser));
      } catch (error) {
        console.error("Could not refresh doctor approval status:", error);
      }
    };
    socket.on("verification_status", refreshDoctorProfile);
    return () => {
      socket.off("verification_status", refreshDoctorProfile);
    };
  }, [token, user]);

  const handleLoginSuccess = (newUser: User, newToken: string) => {
    setUser(newUser);
    setToken(newToken);
    localStorage.setItem("med_user", JSON.stringify(newUser));
    localStorage.setItem("med_token", newToken);
    setSocketAuthToken(newToken);
    
    setActiveTab("dashboard");
  };

  const handleLogout = () => {
    setSocketAuthToken(null);
    setUser(null);
    setToken(null);
    localStorage.clear();
  };

  if (!user) {
    return (
      <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-slate-500">جارٍ تحميل النظام...</div>}>
        <Auth onLoginSuccess={handleLoginSuccess} />
      </Suspense>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans selection:bg-blue-500/10 selection:text-blue-600" dir="rtl">
      
      {/* GLOBAL Header Navigation: White Bento Glassmorphism */}
      <header className="bg-white/85 backdrop-blur-md border-b border-slate-200 sticky top-0 z-40 px-4 py-3 shadow-xs">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          
          {/* Logo brand */}
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 bg-blue-50 rounded-xl border border-blue-100 flex items-center justify-center text-blue-600">
              <Stethoscope className="w-5.5 h-5.5 text-blue-600 animate-pulse" />
            </div>
            <div>
              <h1 className="text-sm font-extrabold text-slate-800 tracking-tight leading-none">
                نظام التشخيص الطبي الذكـي
              </h1>
              <span className="text-[10px] text-slate-400 font-bold tracking-wide mt-1 block">Intelligent Diagnostic & Medical AI System</span>
            </div>
          </div>

          {/* Nav pills for Doctors to switch views: Embedded Bento Control */}
          {user.role === UserRole.DOCTOR && (
            <div className="hidden sm:flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200/60 text-xs">
              <button
                onClick={() => setActiveTab("dashboard")}
                className={`px-4 py-1.5 rounded-lg font-bold transition-all cursor-pointer ${
                  activeTab === "dashboard"
                    ? "bg-white text-blue-600 shadow-sm border border-slate-200/50"
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                لوحة المتابعة الطبية
              </button>
            </div>
          )}

          {/* Profile card dropdown & Logout trigger */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 bg-slate-100 p-1.5 px-3.5 rounded-xl border border-slate-200/60">
              <img
                src={user.avatarUrl || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=60&auto=format&fit=crop"}
                className="w-5.5 h-5.5 rounded-full object-cover shrink-0 border border-white shadow-xs"
                alt={user.name}
              />
              <div className="text-right hidden sm:block">
                <span className="text-xs font-bold text-slate-800 block leading-none">{user.name}</span>
                <span className="text-[10px] text-slate-500 font-bold block mt-1">
                  {user.role === UserRole.DOCTOR ? user.specialty : user.role === UserRole.ADMIN ? "مدير النظام" : "حساب مريض"}
                </span>
              </div>
            </div>

            <button
              onClick={handleLogout}
              className="p-2.5 bg-rose-50 hover:bg-rose-100/50 border border-rose-100 text-rose-600 rounded-xl transition-colors cursor-pointer"
              title="خروج من الحساب"
            >
              <LogOut className="w-4 h-4 scale-x-[-1]" />
            </button>
          </div>

        </div>
      </header>

      {/* MOBILE Tabs Navigation (Doctors only) */}
      {user.role === UserRole.DOCTOR && (
        <div className="sm:hidden bg-white border-b border-slate-200 text-center text-xs">
          <button
            onClick={() => setActiveTab("dashboard")}
            className={`py-3.5 font-bold transition-all border-b-2 ${
              activeTab === "dashboard" ? "border-blue-600 text-blue-600 bg-blue-50/20" : "border-transparent text-slate-500"
            }`}
          >
            لوحة المتابعة والطبيب
          </button>
        </div>
      )}

      {/* Main Container Stage */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 pb-20">
        
        {/* Render View depending on active accounts */}
        <Suspense fallback={<div className="min-h-[400px] flex items-center justify-center text-slate-500">جارٍ تحميل المحتوى...</div>}>
          {user.role === UserRole.PATIENT ? (
            <PatientView user={user} />
          ) : user.role === UserRole.ADMIN ? (
            <AdminPanel user={user} />
          ) : (
            <DoctorDashboard user={user} />
          )}
        </Suspense>

      </main>

      {/* Sticky Bottom Graduation Badge footer */}
      <footer className="p-5 border-t border-slate-200 text-center bg-white/80 text-xs text-slate-500 relative z-30">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3 text-slate-500 text-[11px] font-sans">
          <span className="font-medium">نظام التشخيص الطبي المتقدم بمستوى تخرج فائق • تطوير محمد حازم © 2026</span>
          <span className="flex items-center gap-1.5 bg-blue-50 text-blue-600 px-3 py-1 rounded-full border border-blue-100 font-bold">
            <Sparkles className="w-3.5 h-3.5 text-blue-500" />
            <span>مدعوم بنماذج الاستنتاج والذكاء الاصطناعي الفوري Gemini Flash</span>
          </span>
        </div>
      </footer>

    </div>
  );
}
````

## File: graduation-project-main/src/index.css
````css
@import url('https://fonts.googleapis.com/css2?family=Cairo:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@300;400;500;600;700&display=swap');
@import "tailwindcss";

@theme{
  --font-sans: "Cairo", "Inter", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, SFMono-Regular, monospace;
}

/* Custom scroll bar style for clinical logs */
::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}

::-webkit-scrollbar-track {
  background: #020617; /* slate-950 */
}

::-webkit-scrollbar-thumb {
  background: #1e293b; /* slate-800 */
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: #0d9488; /* teal-600 */
}

/* Smooth printable styling for medical reports */
@media print {
  body {
    background: white !important;
    color: black !important;
  }
  header, footer, button, .print\:hidden {
    display: none !important;
  }
  #printable-report {
    border: none !important;
    box-shadow: none !important;
    background: white !important;
    color: black !important;
    padding: 0 !important;
    margin: 0 !important;
    width: 100% !important;
    position: absolute;
    left: 0;
    top: 0;
  }
}
````

## File: graduation-project-main/src/main.tsx
````typescript
import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

const nativeFetch = window.fetch.bind(window);
window.fetch = (input: RequestInfo | URL, init?: RequestInit) => {
  const token = localStorage.getItem("med_token");
  const headers = new Headers(init?.headers);
  if (token) headers.set("Authorization", `Bearer ${token}`);
  return nativeFetch(input, { ...init, headers });
};

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
````

## File: graduation-project-main/src/types.ts
````typescript
export enum UserRole {
  DOCTOR = "doctor",
  PATIENT = "patient",
  ADMIN = "admin"
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatarUrl?: string;
  assignedDoctorIds?: string[];
  specialty?: string;
  specialtyLabel?: string;
  verificationStatus?: "pending" | "approved" | "verified" | "rejected" | "suspended";
  reviewedBy?: string;
  reviewedByName?: string;
  reviewedAt?: string;
  approvedAt?: string;
  rejectedAt?: string;
  rejectionReason?: string;
  qualifications?: string;
  certifications?: string[];
  phone?: string;
  age?: number;
  gender?: string;
}

export enum ScanType {
  XRAY = "X-Ray",
  MRI = "MRI",
  CT = "CT Scan"
}

export enum ScanStatus {
  COMPLETED = "completed",
  PENDING = "pending",
  FAILED = "failed"
}

export enum Severity {
  NORMAL = "Normal",
  MILD = "Mild",
  MODERATE = "Moderate",
  CRITICAL = "Critical"
}

export interface DiagnosticResult {
  diagnosis: string;
  confidence: number;
  normalConfidence: number;
  reportArabic: string;
  findings: string[];
  recommendedSpecialty: string;
  severity: Severity;
  recommendations: string[];
}

export interface DiagnosisReview {
  id: string;
  scanId: string;
  patientId: string;
  reviewerId: string;
  reviewerName: string;
  status: "approved" | "rejected" | "additional_information_required";
  result: DiagnosticResult;
  medicalObservations?: string;
  doctorNotes?: string;
  additionalTests?: string[];
  prescriptionReference?: string;
  reviewedAt: string;
}

export interface MedicalScan {
  id: string;
  patientId: string;
  patientName: string;
  patientAge?: number;
  patientGender?: string;
  doctorName?: string;
  scanType: ScanType;
  kind?: "xray" | "lab" | "other";
  uploadedAt: string;
  imageUrl: string; // Base64 or standard reference
  status: ScanStatus;
  result?: DiagnosticResult;
  specialty?: string;
  approvalStatus?: "pending" | "approved" | "rejected";
  latestReview?: DiagnosisReview;
  diagnosisReviews?: DiagnosisReview[];
}

export interface ChatMessage {
  id: string;
  sender: "user" | "bot";
  text: string;
  timestamp: string;
}

export interface DashboardStats {
  totalPatients: number;
  totalScans: number;
  criticalCases: number;
  completedReports: number;
  weeklyScans: { name: string; count: number }[];
  scansByType: { name: string; value: number }[];
  severityDistribution: { name: string; value: number }[];
}

export interface VoiceCallRecord {
  id: string;
  patientId: string;
  doctorId: string;
  date: string;
  audioUrl?: string; // Optional: in case we want to store base64 or URL
  transcription: string;
  summary: string;
}
````

## File: graduation-project-main/src/vite-env.d.ts
````typescript
/// <reference types="vite/client" />
````

## File: graduation-project-main/tests/access-control.test.ts
````typescript
import assert from "node:assert/strict";
import test from "node:test";
import { canAccessCall, canAccessPatient } from "../src/security/access-control.ts";

const assignedPatient = { id: "patient-1", assignedDoctorIds: ["doctor-1"] };
const doctor = { id: "doctor-1", role: "doctor", specialty: "Cardiology" };
const otherDoctor = { id: "doctor-2", role: "doctor", specialty: "Cardiology" };

test("doctor patient access requires an explicit assignment, not a matching specialty", () => {
  assert.equal(canAccessPatient(doctor, assignedPatient), true);
  assert.equal(canAccessPatient(otherDoctor, assignedPatient), false);
});

test("patients can access only their own record and admins can access assigned records", () => {
  assert.equal(canAccessPatient({ id: "patient-1", role: "patient" }, assignedPatient), true);
  assert.equal(canAccessPatient({ id: "patient-2", role: "patient" }, assignedPatient), false);
  assert.equal(canAccessPatient({ id: "admin-1", role: "admin" }, assignedPatient), true);
});

test("doctors cannot access another doctor's call, even when assigned to the patient", () => {
  const otherDoctorCall = { patientId: "patient-1", doctorId: "doctor-2" };
  assert.equal(canAccessCall(doctor, otherDoctorCall, assignedPatient), false);
  assert.equal(
    canAccessCall(doctor, { patientId: "patient-1", doctorId: "doctor-1" }, assignedPatient),
    true
  );
});
````

## File: graduation-project-main/tests/api-authorization.test.ts
````typescript
import assert from "node:assert/strict";
import { spawn, type ChildProcess } from "node:child_process";
import { once } from "node:events";
import { mkdtemp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import bcrypt from "bcryptjs";
import { io as createSocketClient, type Socket } from "socket.io-client";

type ApiResponse = { status: number; body: any };

async function request(baseUrl: string, route: string, token: string, method = "GET", body?: unknown): Promise<ApiResponse> {
  const response = await fetch(`${baseUrl}${route}`, {
    method,
    headers: {
      Authorization: `Bearer ${token}`,
      ...(body === undefined ? {} : { "Content-Type": "application/json" })
    },
    body: body === undefined ? undefined : JSON.stringify(body)
  });
  const text = await response.text();
  return { status: response.status, body: text ? JSON.parse(text) : null };
}

async function waitForServer(baseUrl: string, child: ChildProcess): Promise<void> {
  const deadline = Date.now() + 30_000;
  while (Date.now() < deadline) {
    if (child.exitCode !== null) throw new Error(`Test server exited with code ${child.exitCode}.`);
    try {
      const response = await fetch(baseUrl);
      if (response.ok) return;
    } catch {
      await new Promise(resolve => setTimeout(resolve, 200));
    }
  }
  throw new Error("Test server did not become ready.");
}

function connectSocket(baseUrl: string, token?: string): Promise<Socket> {
  const socket = createSocketClient(baseUrl, {
    auth: token ? { token } : {},
    reconnection: false,
    timeout: 5_000
  });
  return new Promise((resolve, reject) => {
    socket.once("connect", () => resolve(socket));
    socket.once("connect_error", error => {
      socket.close();
      reject(error);
    });
  });
}

function onceSocketEvent(socket: Socket, event: string): Promise<any> {
  return new Promise(resolve => socket.once(event, resolve));
}

test("doctor APIs enforce assigned-patient and call ownership authorization", async t => {
  const root = process.cwd();
  const dataDir = await mkdtemp(path.join(os.tmpdir(), "ai-doctor-auth-test-"));
  const port = 40_000 + Math.floor(Math.random() * 20_000);
  const baseUrl = `http://127.0.0.1:${port}`;
  const doctorTwoHash = await bcrypt.hash("test-only-password", 4);
  const sockets: Socket[] = [];

  await mkdir(dataDir, { recursive: true });
  await writeFile(path.join(dataDir, "users.json"), JSON.stringify([{
    id: "doctor-2",
    email: "doctor-2@test.invalid",
    name: "Test Doctor Two",
    role: "doctor",
    specialty: "أخصائي أمراض الصدر والرئة",
    verificationStatus: "verified",
    passwordHash: doctorTwoHash
  }]));
  await writeFile(path.join(dataDir, "scans.json"), JSON.stringify([{
    id: "scan-patient-1",
    patientId: "pat-1",
    patientName: "Test Patient",
    scanType: "X-Ray",
    uploadedAt: new Date().toISOString(),
    imageUrl: "data:image/png;base64,dGVzdA==",
    status: "completed",
    result: { diagnosis: "test", recommendedSpecialty: "أخصائي أمراض الصدر والرئة" }
  }]));
  await writeFile(path.join(dataDir, "calls.json"), JSON.stringify([{
    id: "call-private",
    patientId: "pat-3",
    doctorId: "doc-1",
    date: new Date().toISOString(),
    transcription: "test",
    summary: "test"
  }]));
  await writeFile(path.join(dataDir, "notifications.json"), JSON.stringify([
    {
      id: "patient-notification",
      recipientId: "pending-doctor",
      type: "assignment",
      title: "Patient update",
      message: "private patient notification",
      createdAt: new Date().toISOString(),
      read: false
    },
    {
      id: "verification-notification",
      recipientId: "pending-doctor",
      type: "verification",
      title: "Verification update",
      message: "private verification notification",
      createdAt: new Date().toISOString(),
      read: false
    }
  ]));
  const pendingDoctorHash = await bcrypt.hash("test-only-password", 4);
  await writeFile(path.join(dataDir, "pending-doctor.json"), JSON.stringify({
    id: "pending-doctor",
    email: "pending-doctor@test.invalid",
    name: "Pending Doctor",
    role: "doctor",
    specialty: "cardiology",
    verificationStatus: "pending",
    passwordHash: pendingDoctorHash
  }));
  const initialUsers = JSON.parse(await readFile(path.join(dataDir, "users.json"), "utf8"));
  initialUsers.push(JSON.parse(await readFile(path.join(dataDir, "pending-doctor.json"), "utf8")));
  await writeFile(path.join(dataDir, "users.json"), JSON.stringify(initialUsers));
  await rm(path.join(dataDir, "pending-doctor.json"));

  const startServer = () => spawn(process.execPath, ["--import", "tsx", "server.ts"], {
    cwd: root,
    env: {
      ...process.env,
      NODE_ENV: "development",
      PORT: String(port),
      DATA_DIR: dataDir,
      DISABLE_MONGODB: "true",
      MONGODB_URI: "",
      ENABLE_DEMO: "true",
      GEMINI_API_KEY: "",
      JWT_SECRET: "test-only-secret-with-at-least-32-characters"
    },
    stdio: "ignore"
  });
  let child = startServer();

  const stopServer = async () => {
    if (child.exitCode === null && child.signalCode === null) {
      const exited = once(child, "exit");
      child.kill();
      await Promise.race([exited, new Promise(resolve => setTimeout(resolve, 5_000))]);
    }
  };

  t.after(async () => {
    sockets.forEach(socket => socket.close());
    await stopServer();
    await rm(dataDir, { recursive: true, force: true });
  });

  await waitForServer(baseUrl, child);

  const adminLogin = await fetch(`${baseUrl}/api/auth/demo`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ role: "admin" })
  }).then(response => response.json());
  const doctorOneLogin = await fetch(`${baseUrl}/api/auth/demo`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ role: "doctor" })
  }).then(response => response.json());
  const doctorTwoLogin = await fetch(`${baseUrl}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: "doctor-2@test.invalid", password: "test-only-password" })
  }).then(response => response.json());
  const pendingDoctorLogin = await fetch(`${baseUrl}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: "pending-doctor@test.invalid", password: "test-only-password" })
  }).then(response => response.json());
  const patientLogin = await fetch(`${baseUrl}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: "patient@medical.ai", password: "123456" })
  }).then(response => response.json());
  const patientThreeLogin = await fetch(`${baseUrl}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: "ali@medical.ai", password: "123456" })
  }).then(response => response.json());

  assert.ok(adminLogin.token);
  assert.ok(doctorOneLogin.token);
  assert.ok(doctorTwoLogin.token);
  assert.ok(pendingDoctorLogin.token);
  assert.ok(patientLogin.token);
  assert.ok(patientThreeLogin.token);

  const legacyDoctorProfile = await request(baseUrl, "/api/auth/me", doctorTwoLogin.token);
  assert.equal(legacyDoctorProfile.status, 200);
  assert.equal(legacyDoctorProfile.body.verificationStatus, "pending");
  assert.equal((await request(baseUrl, "/api/patients", doctorTwoLogin.token)).status, 403);
  const migratedUsers = JSON.parse(await readFile(path.join(dataDir, "users.json"), "utf8"));
  assert.equal(migratedUsers.find((user: any) => user.id === "doctor-2").verificationStatus, "pending");
  assert.ok(migratedUsers.find((user: any) => user.id === "doctor-2").passwordHash);

  const pendingProfile = await request(baseUrl, "/api/auth/me", pendingDoctorLogin.token);
  assert.equal(pendingProfile.status, 200);
  assert.equal(pendingProfile.body.verificationStatus, "pending");
  assert.equal((await request(baseUrl, "/api/doctor-verifications/me", pendingDoctorLogin.token)).status, 200);

  const assignedToDoctorOne = await request(baseUrl, "/api/patients/pat-1/assignments", adminLogin.token, "PATCH", {
    assignedDoctorIds: ["doc-1"]
  });
  const assignedToDoctorTwo = await request(baseUrl, "/api/patients/pat-3/assignments", adminLogin.token, "PATCH", {
    assignedDoctorIds: ["doctor-2"]
  });
  assert.equal(assignedToDoctorOne.status, 200);
  assert.equal(assignedToDoctorTwo.status, 200);
  assert.equal((await request(baseUrl, "/api/patients/pat-3/assignments", adminLogin.token, "PATCH", {
    assignedDoctorIds: ["doctor-2", "pending-doctor"]
  })).status, 200);
  assert.equal((await request(baseUrl, "/api/patients", pendingDoctorLogin.token)).status, 403);
  assert.equal((await request(baseUrl, "/api/doctors", pendingDoctorLogin.token)).status, 403);
  assert.equal((await request(baseUrl, "/api/specialties", pendingDoctorLogin.token)).status, 403);
  assert.equal((await request(baseUrl, "/api/dashboard/stats", pendingDoctorLogin.token)).status, 403);
  assert.equal((await request(baseUrl, "/api/scans?patientId=pat-3", pendingDoctorLogin.token)).status, 403);
  assert.equal((await request(baseUrl, "/api/conversations", pendingDoctorLogin.token)).status, 403);
  assert.equal((await request(baseUrl, "/api/conversations/pat-3/patient-summary", pendingDoctorLogin.token)).status, 403);
  assert.equal((await request(baseUrl, "/api/calls/pat-3", pendingDoctorLogin.token)).status, 403);
  assert.equal((await request(baseUrl, "/api/calls", pendingDoctorLogin.token)).status, 403);
  assert.equal((await request(baseUrl, "/api/conversations/pat-3/messages", pendingDoctorLogin.token)).status, 403);
  assert.equal((await request(baseUrl, "/api/conversations/pat-3/messages", pendingDoctorLogin.token, "POST", {
    text: "unauthorized",
    senderId: "pending-doctor",
    senderRole: "doctor"
  })).status, 403);
  const pendingNotifications = await request(baseUrl, "/api/notifications", pendingDoctorLogin.token);
  assert.equal(pendingNotifications.status, 200);
  assert.deepEqual(pendingNotifications.body.map((notification: any) => notification.id), ["verification-notification"]);
  assert.equal((await request(
    baseUrl,
    "/api/notifications/patient-notification/read",
    pendingDoctorLogin.token,
    "POST"
  )).status, 403);
  assert.equal((await request(
    baseUrl,
    "/api/admin/doctors/pending-doctor/status",
    doctorTwoLogin.token,
    "POST",
    { status: "approved" }
  )).status, 403);
  const approvedLegacyDoctor = await request(
    baseUrl,
    "/api/admin/doctors/doctor-2/status",
    adminLogin.token,
    "POST",
    { status: "approved" }
  );
  assert.equal(approvedLegacyDoctor.status, 200);
  assert.equal(approvedLegacyDoctor.body.verificationStatus, "approved");
  assert.equal(approvedLegacyDoctor.body.reviewedBy, "admin-1");
  assert.ok(approvedLegacyDoctor.body.approvedAt);
  assert.equal((await request(
    baseUrl,
    "/api/admin/doctors/doc-1/status",
    doctorTwoLogin.token,
    "POST",
    { status: "approved" }
  )).status, 403);
  const approvedDemoDoctor = await request(
    baseUrl,
    "/api/admin/doctors/doc-1/status",
    adminLogin.token,
    "POST",
    { status: "approved" }
  );
  assert.equal(approvedDemoDoctor.status, 200);
  assert.equal(approvedDemoDoctor.body.verificationStatus, "approved");
  assert.equal((await request(baseUrl, "/api/auth/me", patientLogin.token)).body.role, "patient");

  const pendingCallSocket = await connectSocket(baseUrl, pendingDoctorLogin.token);
  sockets.push(pendingCallSocket);
  const pendingCallDenied = onceSocketEvent(pendingCallSocket, "call:error");
  pendingCallSocket.emit("call:invite", { toUserId: "pat-3", callType: "audio" });
  assert.ok((await pendingCallDenied).message);

  const approvedPendingDoctor = await request(
    baseUrl,
    "/api/admin/doctors/pending-doctor/status",
    adminLogin.token,
    "POST",
    { status: "approved" }
  );
  assert.equal(approvedPendingDoctor.status, 200);
  assert.equal(approvedPendingDoctor.body.verificationStatus, "approved");
  assert.equal(approvedPendingDoctor.body.reviewedBy, "admin-1");
  assert.ok(approvedPendingDoctor.body.approvedAt);
  const approvedPatients = await request(baseUrl, "/api/patients", pendingDoctorLogin.token);
  assert.equal(approvedPatients.status, 200);
  assert.deepEqual(approvedPatients.body.map((patient: any) => patient.id), ["pat-3"]);
  assert.equal((await request(baseUrl, "/api/scans?patientId=pat-1", pendingDoctorLogin.token)).status, 403);
  assert.equal((await request(baseUrl, "/api/conversations/pat-3/messages", doctorTwoLogin.token, "POST", {
    text: "spoofed sender",
    senderId: "doc-1",
    senderRole: "doctor"
  })).status, 403);
  const patientMessageForDoctorTwo = await request(
    baseUrl,
    "/api/conversations/pat-3/messages",
    patientThreeLogin.token,
    "POST",
    { text: "Message for doctor two", senderId: "pat-3", senderRole: "patient", recipientDoctorId: "doctor-2" }
  );
  const patientMessageForPendingDoctor = await request(
    baseUrl,
    "/api/conversations/pat-3/messages",
    patientThreeLogin.token,
    "POST",
    { text: "Message for pending doctor", senderId: "pat-3", senderRole: "patient", recipientDoctorId: "pending-doctor" }
  );
  assert.equal(patientMessageForDoctorTwo.status, 201);
  assert.equal(patientMessageForPendingDoctor.status, 201);
  const doctorTwoMessages = await request(baseUrl, "/api/conversations/pat-3/messages", doctorTwoLogin.token);
  assert.deepEqual(doctorTwoMessages.body.map((message: any) => message.id), [patientMessageForDoctorTwo.body.id]);
  const pendingDoctorMessages = await request(baseUrl, "/api/conversations/pat-3/messages", pendingDoctorLogin.token);
  assert.equal(pendingDoctorMessages.status, 200);
  assert.deepEqual(pendingDoctorMessages.body.map((message: any) => message.id), [patientMessageForPendingDoctor.body.id]);
  assert.equal((await request(
    baseUrl,
    "/api/conversations/pat-3/patient-summary?doctorId=pending-doctor",
    doctorTwoLogin.token
  )).status, 403);
  assert.equal((await request(baseUrl, "/api/admin/doctors?status=pending", adminLogin.token)).body
    .some((doctor: any) => doctor.id === "pending-doctor"), false);
  const rejectedDoctor = await request(
    baseUrl,
    "/api/admin/doctors/pending-doctor/status",
    adminLogin.token,
    "POST",
    { status: "rejected", reason: "License verification failed." }
  );
  assert.equal(rejectedDoctor.body.verificationStatus, "rejected");
  assert.equal(rejectedDoctor.body.rejectionReason, "License verification failed.");
  assert.ok(rejectedDoctor.body.rejectedAt);
  assert.equal((await request(baseUrl, "/api/patients", pendingDoctorLogin.token)).status, 403);
  assert.equal((await request(baseUrl, "/api/scans?patientId=pat-3", pendingDoctorLogin.token)).status, 403);
  assert.equal((await request(baseUrl, "/api/conversations/pat-3/messages", pendingDoctorLogin.token)).status, 403);
  const suspendedDoctor = await request(
    baseUrl,
    "/api/admin/doctors/pending-doctor/status",
    adminLogin.token,
    "POST",
    { status: "suspended" }
  );
  assert.equal(suspendedDoctor.body.verificationStatus, "suspended");
  assert.equal((await request(baseUrl, "/api/patients", pendingDoctorLogin.token)).status, 403);
  assert.equal((await request(baseUrl, "/api/conversations", pendingDoctorLogin.token)).status, 403);
  assert.equal((await request(baseUrl, "/api/calls", pendingDoctorLogin.token)).status, 403);
  const reactivatedDoctor = await request(
    baseUrl,
    "/api/admin/doctors/pending-doctor/status",
    adminLogin.token,
    "POST",
    { status: "approved" }
  );
  assert.equal(reactivatedDoctor.body.verificationStatus, "approved");
  const adminAuditLogs = await request(baseUrl, "/api/audit-logs", adminLogin.token);
  assert.equal(adminAuditLogs.status, 200);
  assert.ok(adminAuditLogs.body.some((log: any) => log.action === "patient.assignments.update"));
  assert.equal((await request(baseUrl, "/api/audit-logs", doctorOneLogin.token)).status, 403);

  await assert.rejects(connectSocket(baseUrl));
  const doctorOneSocket = await connectSocket(baseUrl, doctorOneLogin.token);
  const doctorTwoSocket = await connectSocket(baseUrl, doctorTwoLogin.token);
  const patientSocket = await connectSocket(baseUrl, patientLogin.token);
  sockets.push(doctorOneSocket, doctorTwoSocket, patientSocket);

  const deniedInvite = onceSocketEvent(doctorTwoSocket, "call:error");
  doctorTwoSocket.emit("call:invite", {
    toUserId: "pat-1",
    fromUserId: "doc-1",
    callType: "audio"
  });
  assert.ok((await deniedInvite).message);

  const incomingCall = onceSocketEvent(patientSocket, "call:incoming");
  doctorOneSocket.emit("call:invite", {
    toUserId: "pat-1",
    fromUserId: "doctor-2",
    fromName: "Spoofed Doctor",
    callType: "video"
  });
  const incomingPayload = await incomingCall;
  assert.equal(incomingPayload.fromUserId, "doc-1");
  assert.notEqual(incomingPayload.fromName, "Spoofed Doctor");

  const acceptedCall = onceSocketEvent(doctorOneSocket, "call:accepted");
  patientSocket.emit("call:accept", { toUserId: "doc-1", fromUserId: "doctor-2" });
  assert.equal((await acceptedCall).fromUserId, "pat-1");

  const receivedOffer = onceSocketEvent(patientSocket, "call:offer");
  doctorOneSocket.emit("call:offer", {
    toUserId: "pat-1",
    fromUserId: "doctor-2",
    sdp: { type: "offer", sdp: "test-sdp" }
  });
  const offerPayload = await receivedOffer;
  assert.equal(offerPayload.fromUserId, "doc-1");
  assert.equal(offerPayload.sdp.sdp, "test-sdp");

  const doctorTwoPatients = await request(baseUrl, "/api/patients", doctorTwoLogin.token);
  assert.deepEqual(doctorTwoPatients.body.map((patient: any) => patient.id), ["pat-3"]);
  assert.equal((await request(baseUrl, "/api/patients/pat-1", doctorTwoLogin.token, "PATCH", { name: "Changed" })).status, 403);
  assert.equal((await request(baseUrl, "/api/patients/pat-1/assignments", doctorTwoLogin.token, "PATCH", {
    assignedDoctorIds: ["doctor-2"]
  })).status, 403);

  assert.equal((await request(baseUrl, "/api/scans?patientId=pat-1", doctorTwoLogin.token)).status, 403);
  assert.equal((await request(baseUrl, "/api/scans/scan-patient-1/diagnosis", doctorTwoLogin.token, "PUT", {
    diagnosis: "unauthorized"
  })).status, 403);
  assert.equal((await request(baseUrl, "/api/scans/scan-patient-1", doctorTwoLogin.token, "DELETE")).status, 403);

  assert.deepEqual((await request(baseUrl, "/api/calls", doctorTwoLogin.token)).body, []);
  assert.deepEqual((await request(baseUrl, "/api/calls/pat-3", doctorTwoLogin.token)).body, []);
  assert.equal((await request(baseUrl, "/api/calls/call-private", doctorTwoLogin.token, "PUT", { summary: "changed" })).status, 403);
  assert.equal((await request(baseUrl, "/api/calls/call-private", doctorTwoLogin.token, "DELETE")).status, 403);

  assert.equal((await request(baseUrl, "/api/conversations/pat-1/messages", doctorTwoLogin.token)).status, 403);
  assert.equal((await request(baseUrl, "/api/conversations/pat-3/messages", patientLogin.token)).status, 403);
  assert.equal((await request(baseUrl, "/api/conversations/pat-3/messages", doctorTwoLogin.token)).status, 200);

  const doctorOneScans = await request(baseUrl, "/api/scans?patientId=pat-1", doctorOneLogin.token);
  assert.equal(doctorOneScans.status, 200);
  assert.ok(doctorOneScans.body.some((scan: any) => scan.id === "scan-patient-1"));

  const patientScansBeforeUnavailableAnalysis = await request(baseUrl, "/api/scans?patientId=pat-1", patientLogin.token);
  const analysisUnavailable = await request(baseUrl, "/api/diagnose", patientLogin.token, "POST", {
    patientId: "pat-1",
    scanType: "X-Ray",
    specialty: "general",
    imageUrl: "data:image/png;base64,dGVzdA=="
  });
  assert.equal(analysisUnavailable.status, 503);
  assert.match(analysisUnavailable.body.error, /Gemini/);
  const patientScansAfterUnavailableAnalysis = await request(baseUrl, "/api/scans?patientId=pat-1", patientLogin.token);
  assert.deepEqual(
    patientScansAfterUnavailableAnalysis.body.map((scan: any) => scan.id),
    patientScansBeforeUnavailableAnalysis.body.map((scan: any) => scan.id)
  );
  assert.equal((await request(baseUrl, "/api/chat", patientLogin.token, "POST", { messages: [] })).status, 503);
  const patientCallsBeforeUnavailableAnalysis = await request(baseUrl, "/api/calls/pat-1", patientLogin.token);
  assert.equal((await request(baseUrl, "/api/calls", patientLogin.token, "POST", {
    patientId: "pat-1",
    doctorId: "doc-1",
    audioData: "data:audio/webm;base64,dGVzdA=="
  })).status, 503);
  const patientCallsAfterUnavailableAnalysis = await request(baseUrl, "/api/calls/pat-1", patientLogin.token);
  assert.deepEqual(patientCallsAfterUnavailableAnalysis.body, patientCallsBeforeUnavailableAnalysis.body);

  const review = {
    diagnosis: "Doctor-reviewed assessment",
    confidence: 80,
    normalConfidence: 20,
    reportArabic: "Physician review",
    findings: ["reviewed finding"],
    recommendedSpecialty: "Cardiology",
    severity: "Mild",
    recommendations: ["reviewed recommendation"]
  };
  assert.equal((await request(
    baseUrl,
    "/api/scans/scan-patient-1/diagnosis",
    adminLogin.token,
    "PUT",
    review
  )).status, 403);

  const approvedReview = await request(
    baseUrl,
    "/api/scans/scan-patient-1/diagnosis",
    doctorOneLogin.token,
    "PUT",
    review
  );
  assert.equal(approvedReview.status, 200);
  assert.equal(approvedReview.body.result.diagnosis, "test");
  assert.equal(approvedReview.body.approvalStatus, "approved");
  assert.equal(approvedReview.body.latestReview.result.diagnosis, review.diagnosis);
  assert.equal(approvedReview.body.latestReview.reviewerId, "doc-1");
  assert.ok(approvedReview.body.latestReview.reviewedAt);

  const rejectedReview = await request(
    baseUrl,
    "/api/scans/scan-patient-1/diagnosis",
    doctorOneLogin.token,
    "PUT",
    { ...review, approvalStatus: "rejected" }
  );
  assert.equal(rejectedReview.status, 200);
  assert.equal(rejectedReview.body.approvalStatus, "rejected");
  assert.equal(rejectedReview.body.result.diagnosis, "test");
  assert.equal(rejectedReview.body.diagnosisReviews.length, 2);

  const savedScans = JSON.parse(await readFile(path.join(dataDir, "scans.json"), "utf8"));
  const savedReviews = JSON.parse(await readFile(path.join(dataDir, "diagnosis-reviews.json"), "utf8"));
  const savedNotifications = JSON.parse(await readFile(path.join(dataDir, "notifications.json"), "utf8"));
  const savedAuditLogs = JSON.parse(await readFile(path.join(dataDir, "audit-logs.json"), "utf8"));
  assert.equal(savedScans.find((scan: any) => scan.id === "scan-patient-1").result.diagnosis, "test");
  assert.equal(savedReviews.length, 2);
  assert.ok(savedNotifications.filter((notification: any) => notification.dedupeKey).length >= 2);
  assert.equal(savedAuditLogs.filter((log: any) => log.action === "diagnosis.review").length, 2);

  const patientNotifications = savedNotifications.filter((notification: any) => notification.recipientId === "pat-1");
  assert.equal(patientNotifications.length, 2);
  const notificationRead = await request(
    baseUrl,
    `/api/notifications/${patientNotifications[0].id}/read`,
    patientLogin.token,
    "POST"
  );
  assert.equal(notificationRead.status, 200);
  const notificationsAfterRead = JSON.parse(await readFile(path.join(dataDir, "notifications.json"), "utf8"));
  assert.equal(notificationsAfterRead.find((notification: any) => notification.id === patientNotifications[0].id).read, true);

  await stopServer();
  child = startServer();
  await waitForServer(baseUrl, child);
  const reloadedNotifications = await request(baseUrl, "/api/notifications", patientLogin.token);
  assert.equal(reloadedNotifications.status, 200);
  assert.equal(reloadedNotifications.body.length, 2);
  assert.equal(
    reloadedNotifications.body.find((notification: any) => notification.id === patientNotifications[0].id).read,
    true
  );
  const reloadedAuditLogs = await request(baseUrl, "/api/audit-logs", adminLogin.token);
  assert.equal(reloadedAuditLogs.status, 200);
  assert.ok(reloadedAuditLogs.body.some((log: any) => log.action === "diagnosis.review"));
});
````

## File: graduation-project-main/tests/auth-config.test.ts
````typescript
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import path from "node:path";
import test from "node:test";
import { isStrongJwtSecret, resolveDemoEnabled, resolveJwtSecret } from "../src/security/auth-config.ts";

test("production JWT configuration rejects missing, short, and known fallback secrets", () => {
  assert.throws(() => resolveJwtSecret(undefined, true), /strong JWT_SECRET/);
  assert.throws(() => resolveJwtSecret("too-short", true), /strong JWT_SECRET/);
  assert.throws(
    () => resolveJwtSecret("development-medical-ai-secret-change-in-production", true),
    /strong JWT_SECRET/
  );
  assert.throws(() => resolveJwtSecret("x".repeat(48), true), /strong JWT_SECRET/);
});

test("production JWT configuration accepts a sufficiently long secret", () => {
  const secret = "cryptographically-random-production-secret-value-32";
  assert.equal(isStrongJwtSecret(secret), true);
  assert.equal(resolveJwtSecret(secret, true), secret);
});

test("demo auth is enabled by default only in development and cannot enable in production", () => {
  const first = resolveJwtSecret(undefined, false);
  const second = resolveJwtSecret(undefined, false);
  assert.equal(isStrongJwtSecret(first), true);
  assert.notEqual(first, second);
  assert.equal(resolveDemoEnabled("true", true), false);
  assert.equal(resolveDemoEnabled("true", false), true);
  assert.equal(resolveDemoEnabled(undefined, false), true);
  assert.equal(resolveDemoEnabled("false", false), false);
});

test("production server startup fails before serving when JWT_SECRET is missing", () => {
  const result = spawnSync(
    process.execPath,
    ["--import", "tsx", "-e", "import('./server.ts')"],
    {
      cwd: path.resolve(process.cwd()),
      env: {
        ...process.env,
        NODE_ENV: "production",
        JWT_SECRET: "",
        ENABLE_DEMO: "false",
        MONGODB_URI: "",
        DISABLE_MONGODB: "true"
      },
      encoding: "utf8",
      timeout: 15_000
    }
  );
  assert.notEqual(result.status, 0);
  assert.match(`${result.stdout}\n${result.stderr}`, /strong JWT_SECRET/);
});
````

## File: graduation-project-main/tests/chat-ui.test.ts
````typescript
import assert from "node:assert/strict";
import test from "node:test";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import PatientDoctorChat from "../src/components/PatientDoctorChat.tsx";

test("patient-doctor chat renders speech-language, microphone, and explicit send controls", () => {
  const previousStorage = Object.getOwnPropertyDescriptor(globalThis, "localStorage");
  Object.defineProperty(globalThis, "localStorage", {
    configurable: true,
    value: { getItem: () => null }
  });
  try {
    const markup = renderToStaticMarkup(React.createElement(PatientDoctorChat, {
      patientId: "patient-test",
      patientName: "Test Patient"
    }));
    assert.match(markup, /بدء الإملاء الصوتي/);
    assert.match(markup, /value="ar-EG"/);
    assert.match(markup, /value="en-US"/);
    assert.match(markup, /placeholder="اكتب رسالتك لطبيبك\.\.\."/);
    assert.match(markup, /dir="auto"/);
    assert.match(markup, /<button type="button" aria-label="بدء الإملاء الصوتي"/);
    assert.match(markup, /<button type="submit"[^>]*aria-label="إرسال الرسالة"/);
    assert.match(markup, /إرسال الرسالة/);
  } finally {
    if (previousStorage) Object.defineProperty(globalThis, "localStorage", previousStorage);
    else Reflect.deleteProperty(globalThis, "localStorage");
  }
});
````

## File: graduation-project-main/tests/diagnosis-review.test.ts
````typescript
import assert from "node:assert/strict";
import test from "node:test";
import { attachDiagnosisReviews, type DiagnosisReview } from "../src/security/diagnosis-review.ts";
import { Severity } from "../src/types.ts";

const originalResult = {
  diagnosis: "Original AI assessment",
  confidence: 72,
  normalConfidence: 28,
  reportArabic: "AI preliminary report",
  findings: ["AI finding"],
  recommendedSpecialty: "Cardiology",
  severity: Severity.MILD,
  recommendations: ["AI recommendation"]
};

function review(id: string, status: "approved" | "rejected", reviewedAt: string): DiagnosisReview {
  return {
    id,
    scanId: "scan-1",
    patientId: "patient-1",
    reviewerId: "doctor-1",
    reviewerName: "Dr Reviewer",
    status,
    result: { ...originalResult, diagnosis: `Review ${id}` },
    reviewedAt
  };
}

test("review history does not replace the original AI assessment", () => {
  const scan = { id: "scan-1", result: originalResult, approvalStatus: "approved" };
  const result = attachDiagnosisReviews(scan, [review("review-1", "approved", "2026-11-23T10:00:00.000Z")]);

  assert.equal(result.result, originalResult);
  assert.equal(result.latestReview?.result.diagnosis, "Review review-1");
  assert.equal(result.latestReview?.reviewerId, "doctor-1");
  assert.equal(result.approvalStatus, "approved");
});

test("legacy approval flags do not imply approval without a historical doctor review", () => {
  const result = attachDiagnosisReviews(
    { id: "scan-1", result: originalResult, approvalStatus: "approved" },
    []
  );
  assert.equal(result.approvalStatus, "pending");
  assert.equal(result.latestReview, undefined);
});

test("latest rejection is never represented as physician-approved", () => {
  const result = attachDiagnosisReviews(
    { id: "scan-1", result: originalResult },
    [
      review("review-1", "approved", "2026-11-23T10:00:00.000Z"),
      review("review-2", "rejected", "2026-11-23T11:00:00.000Z")
    ]
  );
  assert.equal(result.approvalStatus, "rejected");
  assert.equal(result.latestReview?.status, "rejected");
  assert.equal(result.diagnosisReviews.length, 2);
});
````

## File: graduation-project-main/tests/doctor-verification.test.ts
````typescript
import assert from "node:assert/strict";
import test from "node:test";
import { mkdtemp, mkdir, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { spawn, type ChildProcess } from "node:child_process";

async function request(baseUrl: string, url: string, token?: string, method = "GET", body?: unknown) {
  const response = await fetch(baseUrl + url, {
    method,
    headers: {
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(body ? { "Content-Type": "application/json" } : {})
    },
    body: body ? JSON.stringify(body) : undefined
  });
  const text = await response.text();
  return { status: response.status, body: text ? JSON.parse(text) : null };
}

async function waitForServer(baseUrl: string, child: ChildProcess) {
  for (let attempt = 0; attempt < 150; attempt++) {
    if (child.exitCode !== null) throw new Error("Verification test server exited.");
    try {
      const response = await fetch(baseUrl);
      if (response.ok) return;
    } catch {}
    await new Promise(resolve => setTimeout(resolve, 200));
  }
  throw new Error("Verification test server did not start.");
}

test("doctor verification workflow persists request and reaches admin decision", async () => {
  const root = process.cwd();
  const dataDir = await mkdtemp(path.join(os.tmpdir(), "doctor-verification-test-"));
  await mkdir(dataDir, { recursive: true });
  const port = 40_000 + Math.floor(Math.random() * 20_000);
  const baseUrl = `http://127.0.0.1:${port}`;
  const child = spawn(process.execPath, ["--import", "tsx", "server.ts"], {
    cwd: root,
    env: {
      ...process.env,
      NODE_ENV: "development",
      PORT: String(port),
      DATA_DIR: dataDir,
      DISABLE_MONGODB: "true",
      MONGODB_URI: "",
      ENABLE_DEMO: "true",
      GEMINI_API_KEY: "",
      JWT_SECRET: "verification-test-secret-with-at-least-32-characters"
    },
    stdio: "ignore"
  });

  try {
    await waitForServer(baseUrl, child);

    const registration = await request(baseUrl, "/api/auth/register", undefined, "POST", {
      name: "د. اختبار تحقق",
      email: "verification-doctor@test.invalid",
      password: "test-password",
      role: "doctor",
      specialty: "cardiology",
      specialtyLabel: "القلب والأوعية الدموية",
      verificationStatus: "approved",
      reviewedBy: "attacker-controlled-admin"
    });
    assert.equal(registration.status, 201);
    assert.equal(registration.body.user.verificationStatus, "pending");
    assert.equal(registration.body.user.reviewedBy, undefined);
    const doctorToken = registration.body.token;

    const submit = await request(baseUrl, "/api/doctor-verifications", doctorToken, "POST", {
      specialty: "cardiology",
      specialtyLabel: "القلب والأوعية الدموية",
      licenseNumber: "LIC-1001",
      professionalInfo: "استشاري أمراض القلب بخبرة سريرية.",
      yearsOfExperience: 12,
      documents: [{
        name: "license.pdf",
        mimeType: "application/pdf",
        dataUrl: "data:application/pdf;base64,JVBERi0xLjQK"
      }]
    });
    assert.equal(submit.status, 201);
    assert.equal(submit.body.status, "pending");
    assert.equal(submit.body.licenseNumber, "LIC-1001");

    const duplicate = await request(baseUrl, "/api/doctor-verifications", doctorToken, "POST", {
      specialty: "cardiology",
      specialtyLabel: "القلب والأوعية الدموية",
      licenseNumber: "LIC-1001",
      professionalInfo: "طلب مكرر",
      yearsOfExperience: 12,
      documents: [{
        name: "license.pdf",
        mimeType: "application/pdf",
        dataUrl: "data:application/pdf;base64,JVBERi0xLjQK"
      }]
    });
    assert.equal(duplicate.status, 409);

    const adminLogin = await request(baseUrl, "/api/auth/demo", undefined, "POST", { role: "admin" });
    assert.equal(adminLogin.status, 200);
    const adminToken = adminLogin.body.token;

    const queue = await request(baseUrl, "/api/admin/doctor-verifications?status=pending&page=1&pageSize=10", adminToken);
    assert.equal(queue.status, 200);
    assert.ok(queue.body.requests.some((request: any) => request.id === submit.body.id));

    const details = await request(baseUrl, `/api/admin/doctor-verifications/${submit.body.id}`, adminToken);
    assert.equal(details.status, 200);
    assert.equal(details.body.status, "under_review");

    const approved = await request(
      baseUrl,
      `/api/admin/doctor-verifications/${submit.body.id}/decision`,
      adminToken,
      "POST",
      { action: "approved", note: "المستندات صحيحة ومطابقة." }
    );
    assert.equal(approved.status, 200);
    assert.equal(approved.body.status, "approved");

    const doctorStatus = await request(baseUrl, "/api/doctor-verifications/me", doctorToken);
    assert.equal(doctorStatus.status, 200);
    assert.equal(doctorStatus.body.status, "approved");
    const doctorProfile = await request(baseUrl, "/api/auth/me", doctorToken);
    assert.equal(doctorProfile.body.verificationStatus, "approved");
    assert.equal(doctorProfile.body.reviewedBy, "admin-1");
    assert.ok(doctorProfile.body.approvedAt);
  } finally {
    child.kill("SIGTERM");
    await rm(dataDir, { recursive: true, force: true });
  }
});
````

## File: graduation-project-main/tests/gemini-analysis.test.ts
````typescript
import assert from "node:assert/strict";
import test from "node:test";
import { parseGeminiAnalysis } from "../src/security/gemini-analysis.ts";

const validPayload = {
  detectedType: "XRAY",
  diagnosis: "Model-generated preliminary assessment",
  confidence: 68,
  normalConfidence: 32,
  severity: "Mild",
  findings: ["finding"],
  recommendations: ["recommendation"],
  recommendedSpecialty: "Pulmonology",
  reportArabic: "Preliminary report"
};

test("Gemini analysis parser preserves model-provided values without defaults", () => {
  const analysis = parseGeminiAnalysis(JSON.stringify(validPayload));
  assert.equal(analysis.detectedType, "XRAY");
  assert.equal(analysis.result.confidence, 68);
  assert.equal(analysis.result.normalConfidence, 32);
  assert.equal(analysis.result.diagnosis, validPayload.diagnosis);
});

test("Gemini analysis parser rejects missing or out-of-range model confidence", () => {
  const { confidence: _confidence, ...withoutConfidence } = validPayload;
  assert.throws(() => parseGeminiAnalysis(JSON.stringify(withoutConfidence)));
  assert.throws(() => parseGeminiAnalysis(JSON.stringify({ ...validPayload, confidence: 101 })));
});

test("Gemini analysis parser rejects empty/unknown diagnoses and fabricated fallback fields", () => {
  assert.throws(() => parseGeminiAnalysis(JSON.stringify({ ...validPayload, diagnosis: "" })));
  assert.throws(() => parseGeminiAnalysis(JSON.stringify({ ...validPayload, findings: "missing list" })));
});

test("Gemini analysis parser handles unknown scans without accepting a diagnosis", () => {
  const analysis = parseGeminiAnalysis(JSON.stringify({
    detectedType: "UNKNOWN",
    diagnosis: "",
    confidence: 0,
    normalConfidence: 0,
    severity: "NORMAL",
    findings: [],
    recommendations: [],
    recommendedSpecialty: "",
    reportArabic: ""
  }));
  assert.equal(analysis.detectedType, "UNKNOWN");
  assert.equal(analysis.result.diagnosis, "");
});

test("Gemini analysis parser normalizes uppercase severity values", () => {
  const analysis = parseGeminiAnalysis(JSON.stringify({ ...validPayload, severity: "CRITICAL" }));
  assert.equal(analysis.result.severity, "Critical");
});

test("Gemini analysis parser accepts JSON code fences and surrounding text", () => {
  const fenced = "```json\n" + JSON.stringify(validPayload) + "\n```";
  assert.equal(parseGeminiAnalysis(fenced).detectedType, "XRAY");
  assert.equal(parseGeminiAnalysis("Response:\n" + JSON.stringify(validPayload) + "\nDone").detectedType, "XRAY");
});
````

## File: graduation-project-main/tests/speech-recognition.test.ts
````typescript
import assert from "node:assert/strict";
import test from "node:test";
import {
  createSpeechRecognition,
  SpeechRecognitionLike,
  SpeechRecognitionWindow
} from "../src/lib/speech-recognition.ts";

class MockRecognition implements SpeechRecognitionLike {
  static instance: MockRecognition;
  lang = "";
  continuous = false;
  interimResults = false;
  onstart: (() => void) | null = null;
  onresult: ((event: Parameters<NonNullable<SpeechRecognitionLike["onresult"]>>[0]) => void) | null = null;
  onerror: ((event: { error: string }) => void) | null = null;
  onend: (() => void) | null = null;
  started = false;
  stopped = false;
  aborted = false;

  constructor() {
    MockRecognition.instance = this;
  }

  start() { this.started = true; }
  stop() { this.stopped = true; }
  abort() { this.aborted = true; }
}

function recognitionWindow(): SpeechRecognitionWindow {
  return { SpeechRecognition: MockRecognition } as unknown as SpeechRecognitionWindow;
}

function createCallbacks(overrides: Partial<Parameters<typeof createSpeechRecognition>[2]> = {}) {
  return {
    onStart: () => {},
    onTranscript: (_text: string) => {},
    onError: (_error: string) => {},
    onEnd: () => {},
    ...overrides
  };
}

test("Arabic and English speech recognition use the selected language", () => {
  for (const language of ["ar-EG", "en-US"]) {
    const recognition = createSpeechRecognition(recognitionWindow(), language, createCallbacks());
    assert.ok(recognition);
    assert.equal(recognition.lang, language);
    assert.equal(recognition.continuous, true);
    assert.equal(recognition.interimResults, true);
  }
});

test("only final speech results are inserted into the editable message draft", () => {
  const transcripts: string[] = [];
  const recognition = createSpeechRecognition(
    recognitionWindow(),
    "ar-EG",
    createCallbacks({ onTranscript: text => transcripts.push(text) })
  );
  assert.ok(recognition?.onresult);
  const results = [
    Object.assign([{ transcript: "interim" }], { isFinal: false }),
    Object.assign([{ transcript: "مرحبا" }], { isFinal: true })
  ] as unknown as ArrayLike<{ isFinal: boolean; readonly [index: number]: { transcript: string } }>;

  recognition.onresult({ resultIndex: 0, results });
  assert.deepEqual(transcripts, ["مرحبا"]);
});

test("English transcription is delivered with separate speech results intact", () => {
  const transcripts: string[] = [];
  const recognition = createSpeechRecognition(
    recognitionWindow(),
    "en-US",
    createCallbacks({ onTranscript: text => transcripts.push(text) })
  );
  assert.ok(recognition?.onresult);
  const results = [
    Object.assign([{ transcript: "hello" }], { isFinal: true }),
    Object.assign([{ transcript: "doctor" }], { isFinal: true })
  ] as unknown as ArrayLike<{ isFinal: boolean; readonly [index: number]: { transcript: string } }>;

  recognition.onresult({ resultIndex: 0, results });
  assert.deepEqual(transcripts, ["hello doctor"]);
});

test("unsupported browsers and microphone permission errors are surfaced", () => {
  const unsupported = {} as SpeechRecognitionWindow;
  assert.equal(createSpeechRecognition(unsupported, "en-US", createCallbacks()), null);

  const errors: string[] = [];
  const recognition = createSpeechRecognition(
    recognitionWindow(),
    "en-US",
    createCallbacks({ onError: error => errors.push(error) })
  );
  recognition?.onerror?.({ error: "not-allowed" });
  assert.deepEqual(errors, ["not-allowed"]);
});

test("recognition exposes explicit stop and abort cleanup controls", () => {
  const recognition = createSpeechRecognition(recognitionWindow(), "en-US", createCallbacks());
  assert.ok(recognition);
  recognition.start();
  recognition.stop();
  recognition.abort();
  assert.equal(MockRecognition.instance.started, true);
  assert.equal(MockRecognition.instance.stopped, true);
  assert.equal(MockRecognition.instance.aborted, true);
});
````

## File: graduation-project-main/.gitignore
````
node_modules/
build/
dist/
coverage/
.DS_Store
*.log
.env*
!.env.example
data/
````

## File: graduation-project-main/%TEMP%
````
v24.15.0
````

## File: graduation-project-main/ai-models.routes.js
````javascript
const express = require("express");
const router = express.Router();
const AIModel = require("../models/AIModel.model");

// Get all AI models
router.get("/", async (req, res) => {
  try {
    const models = await AIModel.find({ isActive: true });
    res.json(models);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// Get single model
router.get("/:id", async (req, res) => {
  try {
    const model = await AIModel.findById(req.params.id);
    if (!model) {
      return res.status(404).json({ error: "Model not found" });
    }
    res.json(model);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// Create model
router.post("/", async (req, res) => {
  try {
    const model = new AIModel(req.body);
    await model.save();
    res.status(201).json(model);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// Update model
router.put("/:id", async (req, res) => {
  try {
    const model = await AIModel.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true }
    );
    if (!model) {
      return res.status(404).json({ error: "Model not found" });
    }
    res.json(model);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
````

## File: graduation-project-main/AIModel.model.ts
````typescript
import mongoose, { Document, Schema } from "mongoose";

export interface IAIModel extends Document {
  name: string;
  version: string;
  type: "imaging" | "laboratory" | "nlp" | "chat";
  supportedTasks: string[];
  supportedExaminationTypes?: string[];
  datasetInfo?: string;
  validationMetrics?: {
    accuracy?: number;
    precision?: number;
    recall?: number;
    f1Score?: number;
  };
  deploymentStatus: "development" | "testing" | "deployed" | "deprecated";
  lastUpdate: Date;
  performance: {
    totalPredictions: number;
    errorRate: number;
    avgResponseTime: number;
  };
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const AIModelSchema: Schema = new Schema(
  {
    name: { type: String, required: true },
    version: { type: String, required: true },
    type: {
      type: String,
      enum: ["imaging", "laboratory", "nlp", "chat"],
      required: true,
    },
    supportedTasks: { type: [String], required: true },
    supportedExaminationTypes: [{ type: String }],
    datasetInfo: { type: String },
    validationMetrics: {
      accuracy: { type: Number },
      precision: { type: Number },
      recall: { type: Number },
      f1Score: { type: Number },
    },
    deploymentStatus: {
      type: String,
      enum: ["development", "testing", "deployed", "deprecated"],
      default: "development",
    },
    lastUpdate: { type: Date, default: Date.now },
    performance: {
      totalPredictions: { type: Number, default: 0 },
      errorRate: { type: Number, default: 0 },
      avgResponseTime: { type: Number, default: 0 },
    },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.model<IAIModel>("AIModel", AIModelSchema);
````

## File: graduation-project-main/Appointment.model.ts
````typescript
import mongoose, { Document, Schema } from "mongoose";

export interface IAppointment extends Document {
  patient: IPatientReference;
  doctor: IDoctorReference;
  specialty: string;
  type: "consultation" | "followup" | "examination" | "telemedicine";
  status: "pending" | "confirmed" | "completed" | "cancelled" | "rejected";
  date: Date;
  time: string;
  reason?: string;
  notes?: string;
  cancellationReason?: string;
  rescheduledFrom?: string;
  createdAt: Date;
  updatedAt: Date;
}

interface IPatientReference {
  id: string;
  name: string;
}

interface IDoctorReference {
  id: string;
  name: string;
  specialty: string;
}

const AppointmentSchema: Schema = new Schema(
  {
    patient: { type: Schema.Types.ObjectId, ref: "Patient", required: true },
    doctor: { type: Schema.Types.ObjectId, ref: "Doctor", required: true },
    specialty: { type: String, required: true },
    type: {
      type: String,
      enum: ["consultation", "followup", "examination", "telemedicine"],
      required: true,
    },
    status: {
      type: String,
      enum: ["pending", "confirmed", "completed", "cancelled", "rejected"],
      default: "pending",
    },
    date: { type: Date, required: true },
    time: { type: String, required: true },
    reason: { type: String },
    notes: { type: String },
    cancellationReason: { type: String },
    rescheduledFrom: { type: String },
  },
  { timestamps: true }
);

export default mongoose.model<IAppointment>("Appointment", AppointmentSchema);
````

## File: graduation-project-main/appointments.routes.js
````javascript
const express = require("express");
const router = express.Router();
const Appointment = require("../models/Appointment.model");
const { auth, authPatient, authDoctor } = require("../middleware auth");

// Get patient appointments
router.get("/patient", authPatient, async (req, res) => {
  try {
    const appointments = await Appointment.find({ patient: req.userId })
      .sort({ date: -1 })
      .limit(20);
    res.json(appointments);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// Get doctor appointments
router.get("/doctor", authDoctor, async (req, res) => {
  try {
    const appointments = await Appointment.find({ doctor: req.userId })
      .sort({ date: -1 })
      .limit(50);
    res.json(appointments);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// Create appointment
router.post("/", authPatient, async (req, res) => {
  try {
    const { doctorId, specialty, type, date, time, reason } = req.body;
    const appointment = new Appointment({
      patient: req.userId,
      doctor: doctorId,
      specialty,
      type,
      date: new Date(date),
      time,
      reason,
      status: "pending",
    });
    await appointment.save();
    res.status(201).json(appointment);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// Update appointment status
router.put("/:id/status", authDoctor, async (req, res) => {
  try {
    const appointment = await Appointment.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    if (!appointment) {
      return res.status(404).json({ error: "Appointment not found" });
    }
    res.json(appointment);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// Cancel appointment
router.put("/:id/cancel", authPatient, async (req, res) => {
  try {
    const appointment = await Appointment.findByIdAndUpdate(
      req.params.id,
      { 
        status: "cancelled",
        cancellationReason: req.body.reason,
      },
      { new: true }
    );
    if (!appointment) {
      return res.status(404).json({ error: "Appointment not found" });
    }
    res.json(appointment);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
````

## File: graduation-project-main/audit-logs.routes.js
````javascript
const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");
const { auth, authAdmin } = require("./middleware");
const AuditLog = mongoose.models.MedicalAuditLog || mongoose.model("MedicalAuditLog", new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  actorId: { type: String, required: true, index: true },
  actorName: { type: String, required: true },
  actorRole: { type: String, required: true },
  action: { type: String, required: true, index: true },
  entity: { type: String, required: true },
  entityId: { type: String, required: true },
  ipAddress: String,
  userAgent: String,
  createdAt: { type: String, required: true, index: true }
}, { timestamps: false }));

router.use(auth, authAdmin);

router.get("/", async (req, res) => {
  try {
    const logs = await AuditLog.find()
      .sort({ createdAt: -1 })
      .limit(100);
    res.json(logs);
  } catch (error) {
    console.error("Failed to load audit logs:", error);
    res.status(500).json({ error: "Server error" });
  }
});

// Get logs for specific entity
router.get("/:entity/:entityId", async (req, res) => {
  try {
    const logs = await AuditLog.find({
      entity: req.params.entity,
      entityId: req.params.entityId,
    })
      .sort({ createdAt: -1 })
      .limit(50);
    res.json(logs);
  } catch (error) {
    console.error("Failed to load entity audit logs:", error);
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
````

## File: graduation-project-main/AuditLog.model.ts
````typescript
import mongoose, { Document, Schema } from "mongoose";

interface IUserReference {
  id: string;
  name: string;
  email: string;
}

export interface IAuditLog extends Document {
  user: IUserReference;
  action: string;
  entity: "user" | "doctor" | "patient" | "examination" | "report" | "diagnosis" | "appointment" | "prescription" | "referral" | "followup";
  entityId: string;
  details?: any;
  ipAddress?: string;
  userAgent?: string;
  createdAt: Date;
}

const AuditLogSchema: Schema = new Schema(
  {
    user: { type: Schema.Types.ObjectId, ref: "User" },
    action: { type: String, required: true },
    entity: {
      type: String,
      enum: [
        "user",
        "doctor",
        "patient",
        "examination",
        "report",
        "diagnosis",
        "appointment",
        "prescription",
        "referral",
        "followup",
      ],
      required: true,
    },
    entityId: { type: String, required: true },
    details: { type: Schema.Types.Mixed },
    ipAddress: { type: String },
    userAgent: { type: String },
  },
  { timestamps: true }
);

export default mongoose.model<IAuditLog>("AuditLog", AuditLogSchema);
````

## File: graduation-project-main/auth.routes.js
````javascript
const express = require("express");
const router = express.Router();
const User = require("./models/User.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// Login
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ error: "Invalid credentials" });
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ error: "Invalid credentials" });
    }
    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET || "default-secret", { expiresIn: "24h" });
    res.json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        specialty: user.specialty,
      },
    });
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// Register
router.post("/register", async (req, res) => {
  try {
    const { name, email, password, role, specialty } = req.body;
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: "Email already exists" });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({
      name,
      email,
      password: hashedPassword,
      role,
      specialty,
      isVerified: role !== "doctor",
    });
    await user.save();
    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET || "default-secret", { expiresIn: "24h" });
    res.status(201).json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        specialty: user.specialty,
      },
    });
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
````

## File: graduation-project-main/diagnoses.routes.js
````javascript
const express = require("express");
const router = express.Router();
const Diagnosis = require("../models/Diagnosis.model");
const { auth, authPatient, authDoctor } = require("../middleware auth");

// Get patient diagnoses
router.get("/patient", authPatient, async (req, res) => {
  try {
    const diagnoses = await Diagnosis.find({ patient: req.userId })
      .sort({ createdAt: -1 })
      .limit(20);
    res.json(diagnoses);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// Get diagnosis by ID
router.get("/:id", authPatient, async (req, res) => {
  try {
    const diagnosis = await Diagnosis.findOne({
      _id: req.params.id,
      patient: req.userId,
    });
    if (!diagnosis) {
      return res.status(404).json({ error: "Diagnosis not found" });
    }
    res.json(diagnosis);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// Get doctor diagnoses
router.get("/doctor", authDoctor, async (req, res) => {
  try {
    const diagnoses = await Diagnosis.find({ doctor: req.userId })
      .sort({ createdAt: -1 })
      .limit(50);
    res.json(diagnoses);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// Update diagnosis status
router.put("/:id/status", authDoctor, async (req, res) => {
  try {
    const diagnosis = await Diagnosis.findByIdAndUpdate(
      req.params.id,
      { 
        status: req.body.status,
        clinicalComments: req.body.comments,
        correctedAssessment: req.body.correctedAssessment,
      },
      { new: true }
    );
    if (!diagnosis) {
      return res.status(404).json({ error: "Diagnosis not found" });
    }
    res.json(diagnosis);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// Approve diagnosis
router.put("/:id/approve", authDoctor, async (req, res) => {
  try {
    const diagnosis = await Diagnosis.findByIdAndUpdate(
      req.params.id,
      { 
        status: "Doctor Approved",
        approvalTimestamp: Date.now(),
        approvedBy: req.userId,
      },
      { new: true }
    );
    if (!diagnosis) {
      return res.status(404).json({ error: "Diagnosis not found" });
    }
    res.json(diagnosis);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
````

## File: graduation-project-main/Diagnosis.model.ts
````typescript
import mongoose, { Document, Schema } from "mongoose";

export interface IDiagnosis extends Document {
  patient: IPatientReference;
  examination: IExaminationReference;
  doctor: IDoctorReference;
  aiGenerated: boolean;
  status: "Preliminary" | "Doctor Approved" | "Rejected" | "Under Review";
  clinicalComments?: string;
  correctedAssessment?: string;
  approvalTimestamp?: Date;
  approvedBy?: IDoctorReference;
  confidenceScore: number;
  severity: "Normal" | "Mild" | "Moderate" | "Critical";
  createdAt: Date;
  updatedAt: Date;
}

interface IPatientReference {
  id: string;
  name: string;
}

interface IExaminationReference {
  id: string;
  scanType: string;
}

interface IDoctorReference {
  id: string;
  name: string;
  specialty: string;
}

const DiagnosisSchema: Schema = new Schema(
  {
    patient: { type: Schema.Types.ObjectId, ref: "Patient", required: true },
    examination: { type: Schema.Types.ObjectId, ref: "MedicalExamination", required: true },
    doctor: { type: Schema.Types.ObjectId, ref: "Doctor" },
    aiGenerated: { type: Boolean, default: true },
    status: {
      type: String,
      enum: ["Preliminary", "Doctor Approved", "Rejected", "Under Review"],
      default: "Preliminary",
    },
    clinicalComments: { type: String },
    correctedAssessment: { type: String },
    approvalTimestamp: { type: Date },
    approvedBy: { type: Schema.Types.ObjectId, ref: "Doctor" },
    confidenceScore: { type: Number, required: true },
    severity: {
      type: String,
      enum: ["Normal", "Mild", "Moderate", "Critical"],
      required: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model<IDiagnosis>("Diagnosis", DiagnosisSchema);
````

## File: graduation-project-main/display_metrics.py
````python
#!/usr/bin/env python3
"""Display Isolation Forest vs Extra Trees comparison metrics in terminal."""

import sys

def print_colored(text, color_code):
    """Print text with ANSI color color_code."""
    print(f"\033[{color_code}m{text}\033[0m")

def print_table(metrics_data):
    """Print the metrics table formatted for terminal display."""
    # Table headers
    headers = ["Metric", "Isolation Forest", "Extra Trees (supervised)"]
    
    # Column widths
    metric_width = 25
    if_width = 20
    et_width = 25
    
    # Print top border
    print("+" + "-" * (metric_width + if_width + et_width + 4) + "+")
    
    # Print header row
    header_row = f"| {headers[0]:<{metric_width}} | {headers[1]:<{if_width}} | {headers[2]:<{et_width}} |"
    print("|" + "".center(metric_width + if_width + et_width + 4, " ") + "|")
    print(header_row)
    print("|" + "".center(metric_width + if_width + et_width + 4, " ") + "|")
    
    # Print separator
    print("+" + "-" * (metric_width + if_width + et_width + 4) + "+")
    
    # Print each metric row
    for metric, if_val, et_val in metrics_data:
        # Determine if value is a percentage
        is_percent = "%" in str(if_val)
        
        # Format values
        if_if = str(if_val).replace("%", "") if is_percent else str(if_val)
        if_et = str(et_val).replace("%", "") if is_percent else str(et_val)
        
        # Color coding: green for good values, red for bad
        if metric in ["Accuracy", "Precision", "Recall", "F1 score", "ROC-AUC"]:
            if_val_color = "92"  # green
            et_val_color = "92"  # green
        elif metric in ["False positive rate", "False negative rate"]:
            if_val_color = "91"  # red (but 0.0% is good)
            et_val_color = "91"  # red (but 0.0% is good)
        elif metric == "Inference time":
            if_val_color = "93"  # yellow
            et_val_color = "93"  # yellow
        else:
            if_val_color = "97"  # white
            et_val_color = "97"  # white
        
        # Format row
        row = f"| {metric:<{metric_width}} | "
        if is_percent:
            row += f"\033[{if_val_color}m{if_val:<{if_width}}\033[0m | "
            row += f"\033[{et_val_color}m{et_val:<{et_width}}\033[0m |"
        else:
            row += f"{if_val:<{if_width}} | "
            row += f"{et_val:<{et_width}} |"
        
        print(row)
        
        # Print separator after each row
        print("+" + "-" * (metric_width + if_width + et_width + 4) + "+")
    
    # Print inference time note
    print("\n" + "=" * (metric_width + if_width + et_width + 4))
    print(f"{'Note:':^{metric_width + if_width + et_width + 4}}")
    print(f"{'Isolation Forest inference time: Not measured'.center(metric_width + if_width + et_width + 4)}")
    print(f"{'Extra Trees (supervised) inference time: 9.47 ms per window'.center(metric_width + if_width + et_width + 4)}")
    print("=" * (metric_width + if_width + et_width + 4) + "\n")

def main():
    """Main function to display the metrics."""
    # Metrics data
    metrics_data = [
        ("Accuracy", "100.0%", "100.0%"),
        ("Precision", "100.0%", "100.0%"),
        ("Recall", "100.0%", "100.0%"),
        ("F1 score", "100.0%", "100.0%"),
        ("ROC-AUC", "100.0%", "100.0%"),
        ("False positive rate", "0.0%", "0.0%"),
        ("False negative rate", "0.0%", "0.0%"),
        ("Inference time", "Not measured", "9.47 ms per window"),
    ]
    
    print("\n" + "=" * 60)
    print("           MODEL COMPARISON METRICS")
    print("=" * 60 + "\n")
    
    print_table(metrics_data)
    
    print("\n" + "=" * 60)
    print("Both models achieved perfect scores (100.0%) on all")
    print("evaluation metrics. Extra Trees is faster with")
    print("9.47 ms per window inference time.")
    print("=" * 60 + "\n")

if __name__ == "__main__":
    try:
        main()
    except KeyboardInterrupt:
        print("\n\nDisplay interrupted by user.")
        sys.exit(0)
    except Exception as e:
        print(f"\nError displaying metrics: {e}")
        sys.exit(1)
````

## File: graduation-project-main/Doctor.model.ts
````typescript
import mongoose, { Document, Schema } from "mongoose";

interface IUserReference {
  id: string;
  name: string;
  email: string;
}

export interface IDoctor extends Document {
  user: IUserReference;
  specialty: string[] | string;
  qualifications?: string;
  university?: string;
  yearsOfExperience?: number;
  certifications?: string[];
  professionalAchievements?: string;
  description?: string;
  areasOfExpertise?: string;
  languages?: string[];
  availability?: {
    days: string[];
    startTime: string;
    endTime: string;
  };
  verificationStatus: "pending" | "verified" | "rejected";
  avgRating?: number;
  totalReviews?: number;
  createdAt: Date;
  updatedAt: Date;
}

interface IUserReference {
  id: string;
  name: string;
  email: string;
}

const DoctorSchema: Schema = new Schema(
  {
    user: { type: Schema.Types.ObjectId, ref: "User", required: true },
    specialty: [{ type: Schema.Types.ObjectId, ref: "Specialty" }],
    qualifications: { type: String },
    university: { type: String },
    yearsOfExperience: { type: Number },
    certifications: [{ type: String }],
    professionalAchievements: { type: String },
    description: { type: String },
    areasOfExpertise: { type: String },
    languages: [{ type: String }],
    availability: {
      days: [{ type: String }],
      startTime: { type: String },
      endTime: { type: String },
    },
    verificationStatus: {
      type: String,
      enum: ["pending", "verified", "rejected"],
      default: "pending",
    },
    avgRating: { type: Number, default: 0 },
    totalReviews: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model<IDoctor>("Doctor", DoctorSchema);
````

## File: graduation-project-main/doctors.routes.js
````javascript
const express = require("express");
const router = express.Router();
const Doctor = require("./models/Doctor.model");
const Specialty = require("./models/Specialty.model");
const { auth, authDoctor } = require("../middleware/auth");

// Get all specialties
router.get("/specialties", async (req, res) => {
  try {
    const specialties = await Specialty.find({ isActive: true }).sort({ order: 1 });
    res.json(specialties);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// Get doctor profile
router.get("/profile/:id", auth, async (req, res) => {
  try {
    const doctor = await Doctor.findOne({ user: req.userId }).populate("user", "name email");
    if (!doctor) {
      return res.status(404).json({ error: "Doctor not found" });
    }
    res.json(doctor);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// Update doctor profile
router.put("/profile", authDoctor, async (req, res) => {
  try {
    const doctor = await Doctor.findOneAndUpdate(
      { user: req.userId },
      { $set: req.body },
      { new: true }
    );
    if (!doctor) {
      return res.status(404).json({ error: "Doctor not found" });
    }
    res.json(doctor);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
````

## File: graduation-project-main/examinations.routes.js
````javascript
const express = require("express");
const router = express.Router();
const Examination = require("../models/MedicalExamination.model");
const { auth, authPatient, authDoctor } = require("../middleware/auth");

// Get all examinations (with filtering)
router.get("/", authDoctor, async (req, res) => {
  try {
    const filter = {};
    if (req.query.specialty) filter.specialty = req.query.specialty;
    if (req.query.status) filter.status = req.query.status;
    
    const examinations = await Examination.find(filter)
      .sort({ uploadedAt: -1 })
      .limit(50);
    res.json(examinations);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// Get examination by ID
router.get("/:id", authDoctor, async (req, res) => {
  try {
    const examination = await Examination.findById(req.params.id);
    if (!examination) {
      return res.status(404).json({ error: "Examination not found" });
    }
    res.json(examination);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// Update examination status
router.put("/:id/status", authDoctor, async (req, res) => {
  try {
    const examination = await Examination.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    if (!examination) {
      return res.status(404).json({ error: "Examination not found" });
    }
    res.json(examination);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// Add AI result
router.put("/:id/ai-result", authDoctor, async (req, res) => {
  try {
    const examination = await Examination.findByIdAndUpdate(
      req.params.id,
      { aiResult: req.body.aiResult },
      { new: true }
    );
    if (!examination) {
      return res.status(404).json({ error: "Examination not found" });
    }
    res.json(examination);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
````

## File: graduation-project-main/first-part.txt
````
import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI, Type } from "@google/genai";
import { User, UserRole, MedicalScan, ScanType, ScanStatus, Severity, DashboardStats, ChatMessage, VoiceCallRecord, DiagnosticResult } from "./src/types";

dotenv.config();

const app = express();
const ENV_PORT = process.env.PORT ? Number(process.env.PORT) : undefined;
const CLI_PORT_INDEX = process.argv.indexOf("--port");
const CLI_PORT = CLI_PORT_INDEX !== -1 ? Number(process.argv[CLI_PORT_INDEX + 1]) : undefined;
const PORT = ENV_PORT || CLI_PORT || 3000;

// Parse JSON bodies with higher limits for base64 scans
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true, parameterLimit: 50000 }));

// Initialize Gemini Client
const apiKey = process.env.GEMINI_API_KEY;
let ai: GoogleGenAI | null = null;
if (apiKey && apiKey !== "MY_GEMINI_API_KEY") {
  ai = new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });
  console.log("Gemini AI client successfully initialized server-side.");
} else {
  console.log("Gemini API key is not set or using placeholder. Running in demonstration/simulation mode.");
}

// ==========================================
// IN-MEMORY CLINICAL DATA STORE (Preloaded)
// ==========================================

const voiceCalls: VoiceCallRecord[] = [];

const users: User[] = [
  {
    id: "doc-1",
    email: "doctor@medical.ai",
    name: "Ø¯. Ø£Ø­Ù…Ø¯ Ø¥Ø¨Ø±Ø§Ù‡ÙŠÙ…",
    role: UserRole.DOCTOR,
    avatarUrl: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=120&auto=format&fit=crop",
    specialty: "Ø£Ø®ØµØ§Ø¦ÙŠ Ø£Ù…Ø±Ø§Ø¶ Ø§Ù„ØµØ¯Ø± ÙˆØ§Ù„Ø±Ø¦Ø©",
    phone: "01002345678"
  },
  {
    id: "pat-1",
    email: "patient@medical.ai",
    name: "Ù…Ø­Ù…ÙˆØ¯ Ø´Ø§Ù‡ÙŠÙ†",
    role: UserRole.PATIENT,
    avatarUrl: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=120&auto=format&fit=crop",
    age: 24,
    gender: "Ø°ÙƒØ±",
    phone: "01223456789"
````

## File: graduation-project-main/FollowUp.model.ts
````typescript
import mongoose, { Document, Schema } from "mongoose";

export interface IFollowUp extends Document {
  patient: IPatientReference;
  doctor: IDoctorReference;
  followUpDate: Date;
  reason: string;
  requiredExaminations?: string[];
  doctorNotes?: string;
  patientInstructions?: string;
  status: "pending" | "completed" | "missed";
  createdAt: Date;
  updatedAt: Date;
}

interface IPatientReference {
  id: string;
  name: string;
}

interface IDoctorReference {
  id: string;
  name: string;
  specialty: string;
}

const FollowUpSchema: Schema = new Schema(
  {
    patient: { type: Schema.Types.ObjectId, ref: "Patient", required: true },
    doctor: { type: Schema.Types.ObjectId, ref: "Doctor", required: true },
    followUpDate: { type: Date, required: true },
    reason: { type: String, required: true },
    requiredExaminations: [{ type: String }],
    doctorNotes: { type: String },
    patientInstructions: { type: String },
    status: {
      type: String,
      enum: ["pending", "completed", "missed"],
      default: "pending",
    },
  },
  { timestamps: true }
);

export default mongoose.model<IFollowUp>("FollowUp", FollowUpSchema);
````

## File: graduation-project-main/followups.routes.js
````javascript
const express = require("express");
const router = express.Router();
const FollowUp = require("../models/FollowUp.model");
const { auth, authPatient, authDoctor } = require("../middleware auth");

// Get patient follow-ups
router.get("/patient", authPatient, async (req, res) => {
  try {
    const followups = await FollowUp.find({ patient: req.userId })
      .sort({ followUpDate: -1 })
      .limit(20);
    res.json(followups);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// Get doctor follow-ups
router.get("/doctor", authDoctor, async (req, res) => {
  try {
    const followups = await FollowUp.find({ doctor: req.userId })
      .sort({ followUpDate: -1 })
      .limit(50);
    res.json(followups);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// Create follow-up
router.post("/", authDoctor, async (req, res) => {
  try {
    const {
      patientId,
      reason,
      requiredExaminations,
      patientInstructions,
    } = req.body;
    const followUp = new FollowUp({
      patient: patientId,
      doctor: req.userId,
      followUpDate: new Date(req.body.followUpDate),
      reason,
      requiredExaminations,
      patientInstructions,
      status: "pending",
    });
    await followUp.save();
    res.status(201).json(followUp);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// Update follow-up status
router.put("/:id/status", authDoctor, async (req, res) => {
  try {
    const followUp = await FollowUp.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    if (!followUp) {
      return res.status(404).json({ error: "Follow-up not found" });
    }
    res.json(followUp);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
````

## File: graduation-project-main/index.html
````html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>نظام التشخيص الطبي الذكي | Intelligent Medical Diagnostic System</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
````

## File: graduation-project-main/MedicalExamination.model.ts
````typescript
import mongoose, { Document, Schema } from "mongoose";

export interface IMedicalExamination extends Document {
  patient: IPatientReference;
  doctor: IDoctorReference;
  specialty: string;
  scanType: "X-Ray" | "MRI" | "CT Scan" | "Ultrasound" | "Laboratory" | "Other";
  status: "pending" | "processing" | "completed" | "failed";
  fileUrl: string; // Base64 or path to stored file
  aiResult?: IAIResult;
  findings?: string[];
  preliminaryDiagnosis?: string;
  severity?: "Normal" | "Mild" | "Moderate" | "Critical";
  uploadedAt: Date;
  processedAt?: Date;
}

interface IPatientReference {
  id: string;
  name: string;
}

interface IDoctorReference {
  id: string;
  name: string;
  specialty: string;
}

interface IAIResult {
  diagnosis: string;
  confidence: number;
  severity: string;
  findings: string[];
  reportArabic: string;
  recommendedSpecialty: string;
}

const MedicalExaminationSchema: Schema = new Schema(
  {
    patient: { type: Schema.Types.ObjectId, ref: "Patient", required: true },
    doctor: { type: Schema.Types.ObjectId, ref: "Doctor" },
    specialty: { type: String, required: true },
    scanType: { type: String, required: true },
    status: {
      type: String,
      enum: ["pending", "processing", "completed", "failed"],
      default: "pending",
    },
    fileUrl: { type: String, required: true },
    aiResult: {
      diagnosis: { type: String },
      confidence: { type: Number },
      severity: { type: String },
      findings: [{ type: String }],
      reportArabic: { type: String },
      recommendedSpecialty: { type: String },
    },
    findings: [{ type: String }],
    preliminaryDiagnosis: { type: String },
    severity: {
      type: String,
      enum: ["Normal", "Mild", "Moderate", "Critical"],
      default: "Normal",
    },
    uploadedAt: { type: Date, default: Date.now },
    processedAt: { type: Date },
  },
  { timestamps: true }
);

export default mongoose.model<IMedicalExamination>("MedicalExamination", MedicalExaminationSchema);
````

## File: graduation-project-main/MedicalReport.model.ts
````typescript
import mongoose, { Document, Schema } from "mongoose";

export interface IMedicalReport extends Document {
  patient: IPatientReference;
  examination: IExaminationReference;
  specialty: string;
  examinationType: string;
  aiAnalysis?: IAIAnalysis;
  preliminaryDiagnosis?: string;
  doctorReviewStatus: "Uploaded" | "Processing" | "Analysis Completed" | "Pending Doctor Review" | "Under Review" | "Doctor Approved" | "Rejected" | "Additional Examination Required";
  reviewingDoctor?: IDoctorReference;
  doctorComments?: string;
  approvalDate?: Date;
  reportVersion: number;
  confidenceScore?: number;
  createdAt: Date;
  updatedAt: Date;
}

interface IPatientReference {
  id: string;
  name: string;
}

interface IExaminationReference {
  id: string;
  scanType: string;
}

interface IAIAnalysis {
  diagnosis: string;
  confidence: number;
  normalConfidence: number;
  findings: string[];
  recommendations: string[];
  severity: string;
  reportArabic: string;
}

interface IDoctorReference {
  id: string;
  name: string;
  specialty: string;
}

const MedicalReportSchema: Schema = new Schema(
  {
    patient: { type: Schema.Types.ObjectId, ref: "Patient", required: true },
    examination: { type: Schema.Types.ObjectId, ref: "MedicalExamination" },
    specialty: { type: String, required: true },
    examinationType: { type: String, required: true },
    aiAnalysis: {
      diagnosis: { type: String },
      confidence: { type: Number },
      normalConfidence: { type: Number },
      findings: [{ type: String }],
      recommendations: [{ type: String }],
      severity: { type: String },
      reportArabic: { type: String },
    },
    preliminaryDiagnosis: { type: String },
    doctorReviewStatus: {
      type: String,
      enum: [
        "Uploaded",
        "Processing",
        "Analysis Completed",
        "Pending Doctor Review",
        "Under Review",
        "Doctor Approved",
        "Rejected",
        "Additional Examination Required",
      ],
      default: "Uploaded",
    },
    reviewingDoctor: { type: Schema.Types.ObjectId, ref: "Doctor" },
    doctorComments: { type: String },
    approvalDate: { type: Date },
    reportVersion: { type: Number, default: 1 },
    confidenceScore: { type: Number },
  },
  { timestamps: true }
);

export default mongoose.model<IMedicalReport>("MedicalReport", MedicalReportSchema);
````

## File: graduation-project-main/metadata.json
````json
{
  "name": "Intelligent Medical Diagnostic System",
  "description": "AI-powered clinical diagnostic system for X-Ray, MRI, and CT scan analysis and consulting.",
  "requestFramePermissions": [],
  "majorCapabilities": [
    "MAJOR_CAPABILITY_SERVER_SIDE_GEMINI_API"
  ]
}
````

## File: graduation-project-main/middleware.js
````javascript
const jwt = require("jsonwebtoken");

const REJECTED_SECRETS = new Set([
  "default-secret",
  "secret",
  "change-me",
  "your-secret-key",
  "my_jwt_secret",
  "development-medical-ai-secret-change-in-production"
]);

function getJwtSecret() {
  const secret = process.env.JWT_SECRET?.trim();
  if (!secret || Buffer.byteLength(secret, "utf8") < 32 || REJECTED_SECRETS.has(secret.toLowerCase())) {
    return null;
  }
  return secret;
}

exports.auth = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) {
      return res.status(401).json({ error: "Access denied. No token provided." });
    }
    const secret = getJwtSecret();
    if (!secret) return res.status(503).json({ error: "Authentication is not configured securely." });
    const decoded = jwt.verify(token, secret);
    req.userId = decoded.id;
    req.role = decoded.role;
    next();
  } catch (error) {
    res.status(400).json({ error: "Invalid token." });
  }
};

exports.authPatient = (req, res, next) => {
  if (req.role !== "patient") {
    return res.status(403).json({ error: "Access denied. Patient role required." });
  }
  next();
};

exports.authDoctor = (req, res, next) => {
  if (req.role !== "doctor") {
    return res.status(403).json({ error: "Access denied. Doctor role required." });
  }
  next();
};

exports.authReceiverDoctor = (req, res, next) => {
  if (req.role !== "doctor") {
    return res.status(403).json({ error: "Access denied. Doctor role required for referral operations." });
  }
  next();
};

exports.authAdmin = (req, res, next) => {
  if (req.role !== "admin") {
    return res.status(403).json({ error: "Access denied. Admin role required." });
  }
  next();
};
````

## File: graduation-project-main/models
````
/
````

## File: graduation-project-main/Notification.model.ts
````typescript
import mongoose, { Document, Schema } from "mongoose";

export interface INotification extends Document {
  recipient: "patient" | "doctor";
  recipientId: string;
  type: "assignment" | "upload" | "approval" | " rejection" | "appointment" | "referral" | "followup" | "system";
  title: string;
  message: string;
  relatedEntity: "examination" | "report" | "diagnosis" | "appointment" | "referral" | "followup" | "prescription";
  relatedId: string;
  read: boolean;
  createdAt: Date;
}

const NotificationSchema: Schema = new Schema(
  {
    recipient: { type: String, enum: ["patient", "doctor"], required: true },
    recipientId: { type: Schema.Types.ObjectId, required: true },
    type: { type: String, required: true },
    title: { type: String, required: true },
    message: { type: String, required: true },
    relatedEntity: { type: String, required: true },
    relatedId: { type: Schema.Types.ObjectId, required: true },
    read: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.model<INotification>("Notification", NotificationSchema);
````

## File: graduation-project-main/notifications.routes.js
````javascript
const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");
const Notification = mongoose.models.MedicalNotification || mongoose.model("MedicalNotification", new mongoose.Schema({
  recipient: { type: String, enum: ["patient", "doctor"], required: true },
  recipientId: { type: String, required: true, index: true },
  type: { type: String, required: true },
  title: { type: String, required: true },
  message: { type: String, required: true },
  relatedEntity: String,
  relatedId: String,
  read: { type: Boolean, default: false }
}, { timestamps: true }));
const { auth, authPatient, authDoctor } = require("./middleware");

// Get notifications for patient
router.get("/patient", auth, authPatient, async (req, res) => {
  try {
    const notifications = await Notification.find({ recipient: "patient", recipientId: req.userId })
      .sort({ createdAt: -1 })
      .limit(50);
    res.json(notifications);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// Get notifications for doctor
router.get("/doctor", auth, authDoctor, async (req, res) => {
  try {
    const notifications = await Notification.find({ recipient: "doctor", recipientId: req.userId })
      .sort({ createdAt: -1 })
      .limit(50);
    res.json(notifications);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// Mark notification as read
router.put("/:id/read", auth, authPatient, async (req, res) => {
  try {
    const updated = await Notification.findOneAndUpdate(
      { _id: req.params.id, recipient: "patient", recipientId: req.userId },
      { $set: { read: true } },
      { new: true }
    );
    if (!updated) return res.status(404).json({ error: "Notification not found." });
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// Mark all as read
router.put("/read-all", auth, authPatient, async (req, res) => {
  try {
    await Notification.updateMany(
      { recipient: "patient", recipientId: req.userId, read: false },
      { read: true }
    );
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
````

## File: graduation-project-main/output.txt
````

````

## File: graduation-project-main/package.json
````json
{
  "name": "react-example",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "tsx server.ts",
    "build": "vite build && esbuild server.ts --bundle --platform=node --format=cjs --packages=external --sourcemap --outfile=dist/server.cjs",
    "start": "node dist/server.cjs",
    "clean": "rm -rf dist server.js",
    "lint": "tsc --noEmit",
    "test": "node --import tsx --test tests/*.test.ts"
  },
  "dependencies": {
    "@google/genai": "^2.16.0",
    "@tailwindcss/vite": "^4.1.14",
    "@types/cors": "^2.8.19",
    "@vitejs/plugin-react": "^5.0.4",
    "bcryptjs": "^3.0.3",
    "cors": "^2.8.6",
    "dotenv": "^17.2.3",
    "express": "^4.21.2",
    "lucide-react": "^0.546.0",
    "mongodb": "^7.5.0",
    "mongoose": "^9.7.4",
    "motion": "^12.23.24",
    "react": "^19.0.1",
    "react-dom": "^19.0.1",
    "recharts": "^3.8.1",
    "socket.io": "^4.8.3",
    "socket.io-client": "^4.8.3",
    "vite": "^6.2.3",
    "zod": "^4.4.3"
  },
  "devDependencies": {
    "@types/bcryptjs": "^2.4.6",
    "@types/express": "^4.17.21",
    "@types/node": "^22.14.0",
    "@types/react": "^19.2.17",
    "@types/react-dom": "^19.2.3",
    "autoprefixer": "^10.4.21",
    "esbuild": "^0.25.0",
    "tailwindcss": "^4.1.14",
    "tsx": "^4.21.0",
    "typescript": "~5.8.2",
    "vite": "^6.2.3"
  }
}
````

## File: graduation-project-main/Patient.model.ts
````typescript
import mongoose, { Document, Schema } from "mongoose";

export interface IPatient extends Document {
  user: IUserReference;
  dateOfBirth?: Date;
  bloodType?: string;
  allergies?: string[];
  chronicConditions?: string[];
  currentMedications?: string[];
  emergencyContact?: {
    name: string;
    relationship: string;
    phone: string;
  };
  address?: string;
  emergencyPhone?: string;
  createdAt: Date;
  updatedAt: Date;
}

interface IUserReference {
  id: string;
  name: string;
  email: string;
}

const PatientSchema: Schema = new Schema(
  {
    user: { type: Schema.Types.ObjectId, ref: "User", required: true },
    dateOfBirth: { type: Date },
    bloodType: { type: String },
    allergies: [{ type: String }],
    chronicConditions: [{ type: String }],
    currentMedications: [{ type: String }],
    emergencyContact: {
      name: { type: String },
      relationship: { type: String },
      phone: { type: String },
    },
    address: { type: String },
    emergencyPhone: { type: String },
  },
  { timestamps: true }
);

export default mongoose.model<IPatient>("Patient", PatientSchema);
````

## File: graduation-project-main/patients.routes.js
````javascript
const express = require("express");
const router = express.Router();
const Patient = require("./models/Patient.model");
const Examination = require("./models/MedicalExamination.model");
const { auth, authPatient, authDoctor } = require("../middleware/auth");

// Get patient profile
router.get("/profile", authPatient, async (req, res) => {
  try {
    const patient = await Patient.findOne({ user: req.userId });
    if (!patient) {
      return res.status(404).json({ error: "Patient not found" });
    }
    res.json(patient);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// Update patient profile
router.put("/profile", authPatient, async (req, res) => {
  try {
    const patient = await Patient.findOneAndUpdate(
      { user: req.userId },
      { $set: req.body },
      { new: true }
    );
    res.json(patient);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// Get patient examinations
router.get("/examinations", authPatient, async (req, res) => {
  try {
    const examinations = await Examination.find({ patient: req.userId })
      .sort({ uploadedAt: -1 })
      .limit(20);
    res.json(examinations);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// Get single examination
router.get("/examinations/:id", authPatient, async (req, res) => {
  try {
    const examination = await Examination.findOne({
      _id: req.params.id,
      patient: req.userId,
    });
    if (!examination) {
      return res.status(404).json({ error: "Examination not found" });
    }
    res.json(examination);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// Upload examination
router.post("/examinations", authPatient, async (req, res) => {
  try {
    const { specialty, scanType, fileUrl } = req.body;
    const examination = new Examination({
      patient: req.userId,
      specialty,
      scanType,
      fileUrl,
      status: "pending",
    });
    await examination.save();
    res.status(201).json(examination);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
````

## File: graduation-project-main/Prescription.model.ts
````typescript
import mongoose, { Document, Schema } from "mongoose";

export interface IPrescription extends Document {
  patient: IPatientReference;
  doctor: IDoctorReference;
  medicationName: string;
  dosage: string;
  frequency: string;
  duration: string;
  instructions?: string;
  prescriptionDate: Date;
  warnings?: string[];
  status: "active" | "completed" | "cancelled";
  createdAt: Date;
  updatedAt: Date;
}

interface IPatientReference {
  id: string;
  name: string;
}

interface IDoctorReference {
  id: string;
  name: string;
  specialty: string;
}

const PrescriptionSchema: Schema = new Schema(
  {
    patient: { type: Schema.Types.ObjectId, ref: "Patient", required: true },
    doctor: { type: Schema.Types.ObjectId, ref: "Doctor", required: true },
    medicationName: { type: String, required: true },
    dosage: { type: String, required: true },
    frequency: { type: String, required: true },
    duration: { type: String, required: true },
    instructions: { type: String },
    warnings: [{ type: String }],
    status: {
      type: String,
      enum: ["active", "completed", "cancelled"],
      default: "active",
    },
  },
  { timestamps: true }
);

export default mongoose.model<IPrescription>("Prescription", PrescriptionSchema);
````

## File: graduation-project-main/prescriptions.routes.js
````javascript
const express = require("express");
const router = express.Router();
const Prescription = require("../models/Prescription.model");
const { auth, authPatient, authDoctor } = require("../middleware auth");

// Get patient prescriptions
router.get("/patient", authPatient, async (req, res) => {
  try {
    const prescriptions = await Prescription.find({ patient: req.userId })
      .sort({ prescriptionDate: -1 })
      .limit(20);
    res.json(prescriptions);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// Create prescription
router.post("/", authDoctor, async (req, res) => {
  try {
    const {
      patientId,
      medicationName,
      dosage,
      frequency,
      duration,
      instructions,
      warnings,
    } = req.body;
    const prescription = new Prescription({
      patient: patientId,
      doctor: req.userId,
      medicationName,
      dosage,
      frequency,
      duration,
      instructions,
      warnings,
      prescriptionDate: new Date(),
      status: "active",
    });
    await prescription.save();
    res.status(201).json(prescription);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// Update prescription status
router.put("/:id/status", authDoctor, async (req, res) => {
  try {
    const prescription = await Prescription.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    if (!prescription) {
      return res.status(404).json({ error: "Prescription not found" });
    }
    res.json(prescription);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
````

## File: graduation-project-main/Referral.model.ts
````typescript
import mongoose, { Document, Schema } from "mongoose";

export interface IReferral extends Document {
  patient: IPatientReference;
  referringDoctor: IDoctorReference;
  receivingDoctor: IDoctorReference;
  specialty: string;
  reason: string;
  medicalAttachments?: string[];
  referralDate: Date;
  status: "pending" | "accepted" | "rejected" | "completed";
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

interface IPatientReference {
  id: string;
  name: string;
}

interface IDoctorReference {
  id: string;
  name: string;
  specialty: string;
}

const ReferralSchema: Schema = new Schema(
  {
    patient: { type: Schema.Types.ObjectId, ref: "Patient", required: true },
    referringDoctor: { type: Schema.Types.ObjectId, ref: "Doctor", required: true },
    receivingDoctor: { type: Schema.Types.ObjectId, ref: "Doctor", required: true },
    specialty: { type: String, required: true },
    reason: { type: String, required: true },
    medicalAttachments: [{ type: String }],
    referralDate: { type: Date, default: Date.now },
    status: {
      type: String,
      enum: ["pending", "accepted", "rejected", "completed"],
      default: "pending",
    },
    notes: { type: String },
  },
  { timestamps: true }
);

export default mongoose.model<IReferral>("Referral", ReferralSchema);
````

## File: graduation-project-main/referrals.routes.js
````javascript
const express = require("express");
const router = express.Router();
const Referral = require("../models/Referral.model");
const { auth, authPatient, authDoctor } = require("../middleware auth");

// Get patient referrals
router.get("/patient", authPatient, async (req, res) => {
  try {
    const referrals = await Referral.find({ patient: req.userId })
      .sort({ referralDate: -1 })
      .limit(20);
    res.json(referrals);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// Get referring doctor referrals
router.get("/referring", authDoctor, async (req, res) => {
  try {
    const referrals = await Referral.find({ referringDoctor: req.userId })
      .sort({ referralDate: -1 })
      .limit(50);
    res.json(referrals);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// Get receiving doctor referrals
router.get("/receiving", authDoctor, async (req, res) => {
  try {
    const referrals = await Referral.find({ receivingDoctor: req.userId })
      .sort({ referralDate: -1 })
      .limit(50);
    res.json(referrals);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// Create referral
router.post("/", authDoctor, async (req, res) => {
  try {
    const {
      patientId,
      receivingDoctorId,
      specialty,
      reason,
    } = req.body;
    const referral = new Referral({
      patient: patientId,
      referringDoctor: req.userId,
      receivingDoctor: receivingDoctorId,
      specialty,
      reason,
      referralDate: new Date(),
      status: "pending",
    });
    await referral.save();
    
    // TODO: Send notification to receiving doctor
    
    res.status(201).json(referral);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// Update referral status
router.put("/:id/status", authReceiverDoctor, async (req, res) => {
  try {
    const referral = await Referral.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status, notes: req.body.notes },
      { new: true }
    );
    if (!referral) {
      return res.status(404).json({ error: "Referral not found" });
    }
    res.json(referral);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
````

## File: graduation-project-main/reports.routes.js
````javascript
const express = require("express");
const router = express.Router();
const MedicalReport = require("../models/MedicalReport.model");
const { auth, authPatient, authDoctor } = require("../middleware auth");

// Get patient reports
router.get("/patient", authPatient, async (req, res) => {
  try {
    const reports = await MedicalReport.find({ patient: req.userId })
      .sort({ createdAt: -1 })
      .limit(20);
    res.json(reports);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// Get report by ID
router.get("/:id", authPatient, async (req, res) => {
  try {
    const report = await MedicalReport.findOne({
      _id: req.params.id,
      patient: req.userId,
    });
    if (!report) {
      return res.status(404).json({ error: "Report not found" });
    }
    res.json(report);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// Get doctor reports
router.get("/doctor", authDoctor, async (req, res) => {
  try {
    const reports = await MedicalReport.find({
      reviewingDoctor: req.userId,
    })
      .sort({ createdAt: -1 })
      .limit(50);
    res.json(reports);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// Update report status
router.put("/:id/status", authDoctor, async (req, res) => {
  try {
    const report = await MedicalReport.findByIdAndUpdate(
      req.params.id,
      { doctorReviewStatus: req.body.status, reviewingDoctor: req.userId },
      { new: true }
    );
    if (!report) {
      return res.status(404).json({ error: "Report not found" });
    }
    res.json(report);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// Add doctor comments
router.put("/:id/comments", authDoctor, async (req, res) => {
  try {
    const report = await MedicalReport.findByIdAndUpdate(
      req.params.id,
      { doctorComments: req.body.comments },
      { new: true }
    );
    if (!report) {
      return res.status(404).json({ error: "Report not found" });
    }
    res.json(report);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// Approve report
router.put("/:id/approve", authDoctor, async (req, res) => {
  try {
    const report = await MedicalReport.findByIdAndUpdate(
      req.params.id,
      { 
        doctorReviewStatus: "Doctor Approved",
        approvalDate: Date.now(),
        reviewingDoctor: req.userId,
      },
      { new: true }
    );
    if (!report) {
      return res.status(404).json({ error: "Report not found" });
    }
    res.json(report);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
````

## File: graduation-project-main/run_test.bat
````batch
@echo off
start "node" "dist/server.cjs"
timeout /t 3 > nul
curl -s http://localhost:5000/api/health
````

## File: graduation-project-main/SECURITY-REVIEW.md
````markdown
# AI Doctor Security and Integration Audit

**Audit date:** 2026-11-23  
**Scope:** Focused read-only review of the current backend authorization, persistence, notifications, audit logging, Gemini integration, and medical data handling.

## Findings

| # | Severity | File(s) | Lines | Finding and impact | Confidence |
|---|----------|---------|-------|--------------------|------------|
| 1 | 🟠 HIGH | `server.ts` | 817-887, 917-962, 1397-1438, 1503-1591 | Doctor APIs do not consistently require an assignment or explicit case authorization. Specialty matching is used for some reads, while patient updates, scan mutations, calls, and conversations lack equivalent access checks. This creates cross-patient and cross-doctor access/modification risk. | 10/10 |
| 2 | 🟠 HIGH | `server.ts` | 933-995 | Diagnosis review replaces the stored AI result and has no immutable revision history. Any doctor/admin can review any scan without a case-authorization check. | 10/10 |
| 3 | 🟠 HIGH | `server.ts` | 16, 320-324, 451-488 | The application has a known fallback JWT signing secret and assigns the shared password `123456` to seed/demo accounts. If these defaults are used in a deployed environment, tokens may be forgeable and seeded accounts guessable. | 9/10 |
| 4 | 🟠 HIGH | `server.ts`, `src/components/PatientView.tsx` | `server.ts` 1047-1191; `PatientView.tsx` 806-813 | When Gemini is not configured or a request fails, the diagnosis flow falls back to fabricated diagnosis and confidence values and persists a completed scan. Demo labeling in the patient view is not consistently propagated to other consumers. | 10/10 |
| 5 | 🟡 MEDIUM | `server.ts` | 304-308, 710-751 | Mongo notifications are recipient-scoped, but offline notifications are in-memory only, do not survive restart, and have no deduplication. Repeated events can create duplicate notifications. | 9/10 |
| 6 | 🟡 MEDIUM | `server.ts` | 1623-1655 | Socket.IO permits unauthenticated room registration and trusts caller-supplied signaling identities, enabling user impersonation and exposure/manipulation of call signaling. | 9/10 |
| 7 | 🟡 MEDIUM | `server.ts`, `audit-logs.routes.js`, `src/components/AdminPanel.tsx` | `server.ts` 727-751; `audit-logs.routes.js` 5-29; `AdminPanel.tsx` 68-81 | Sensitive operations have no demonstrated persisted audit writes. Admin UI activity entries are hardcoded, and the standalone audit route lacks authentication and admin-role protection. | 9/10 |

## Audit-area status

- **Doctor authorization:** Not consistently enforced. Specialty matching alone does not establish a patient assignment. Potential IDOR paths were identified by code review; no live modified-ID API attempts were executed.
- **MongoDB persistence:** Core scan and account paths use MongoDB when enabled. Notification persistence is Mongo-only; offline notifications and conversations are memory-backed. A separate persisted reports/diagnoses workflow and restart persistence were not demonstrated. No MongoDB data was reset or deleted.
- **Notification integrity:** Listing and marking read are scoped to the authenticated recipient. Duplicate prevention is absent. Transactional ordering with scan persistence was not verified by an API test.
- **Audit logging:** No persisted login, report-access, diagnosis-review, prescription, referral, or permission-change audit events were demonstrated. Append-only/immutability controls were not demonstrated.
- **Gemini integration:** The server has a Google GenAI integration, but missing configuration or request failures can fall through to mock medical output rather than a clear unavailable response. No live Gemini request was run.
- **Medical data integrity:** Diagnosis review overwrites the initial result; immutable history was not found. Reviewer fields are set from the authenticated user in the reviewed flow, but authorization is insufficient. Consistent pending/rejected/approved labeling across all consumers was not demonstrated.

## Validation

- `npm run lint`: passed.
- `npm run build`: passed.
- Focused API tests for IDOR/authorization, MongoDB restart persistence, notification ownership, or diagnosis approval: not found or executed.
- Live MongoDB restart behavior and configured Gemini behavior: not tested.

## Recommended remediation order

1. Enforce assignment/explicit authorization checks on every doctor-facing read and mutation, including calls and conversations.
2. Remove mock diagnosis fallback from the clinical workflow; return an explicit unavailable state when Gemini cannot analyze.
3. Require a production JWT secret and eliminate shared default credentials from deployed account provisioning.
4. Preserve AI output and diagnosis revisions; authorize reviews and expose physician-approved status only after a successful review.
5. Authenticate Socket.IO connections and derive signaling identity from the verified session.
6. Add durable, deduplicated notifications and protected append-only audit events; remove fabricated admin activity entries.

This audit was read-only. No application fixes were made.
````

## File: graduation-project-main/server.js
````javascript
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");
const helmet = require("helmet");
const morgan = require("morgan");
const path = require("path");

dotenv.config();

const app = express();

// Middleware
app.use(cors({ origin: true }));
app.use(helmet());
app.use(morgan("combined"));
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ extended: true }));

// Connect to MongoDB
mongoose
  .connect(process.env.MONGODB_URI || "mongodb://localhost:27017/ai-doctor")
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error("MongoDB connection error:", err));

// Routes
app.use("/api/auth", require("./auth.routes"));
app.use("/api/doctors", require("./doctors.routes"));
app.use("/api/patients", require("./patients.routes"));
app.use("/api/examinations", require("./examinations.routes"));
app.use("/api/reports", require("./reports.routes"));
app.use("/api/diagnoses", require("./diagnoses.routes"));
app.use("/api/notifications", require("./notifications.routes"));
app.use("/api/appointments", require("./appointments.routes"));
app.use("/api/prescriptions", require("./prescriptions.routes"));
app.use("/api/referrals", require("./referrals.routes"));
app.use("/api/followups", require("./followups.routes"));
app.use("/api/ai-models", require("./ai-models.routes"));
app.use("/api/audit-logs", require("./audit-logs.routes"));

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date() });
});

// Error handling
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Something went wrong!" });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

module.exports = app;
````

## File: graduation-project-main/server.ts
````typescript
import express from "express";
import path from "path";
import http from "http";
import dotenv from "dotenv";
import fs from "fs";
import crypto from "crypto";
import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import { Server as SocketIOServer } from "socket.io";
import { GoogleGenAI } from "@google/genai";
import { User, UserRole, MedicalScan, ScanType, ScanStatus, Severity, DashboardStats, ChatMessage, VoiceCallRecord, DiagnosticResult } from "./src/types";
import { canAccessCall, canAccessPatient } from "./src/security/access-control";
import { attachDiagnosisReviews, type DiagnosisReview } from "./src/security/diagnosis-review";
import { resolveDemoEnabled, resolveJwtSecret } from "./src/security/auth-config";
import { parseGeminiAnalysis } from "./src/security/gemini-analysis";
import { registerPatientRecordRoutes } from "./routes/patientRecords";

dotenv.config({ quiet: true, override: false });

const NODE_ENV = process.env.NODE_ENV || "development";
const IS_PRODUCTION = NODE_ENV === "production";
const GEMINI_API_KEY = process.env.GEMINI_API_KEY || "";
const MONGODB_URI = process.env.MONGODB_URI || "";
const JWT_SECRET = resolveJwtSecret(process.env.JWT_SECRET, IS_PRODUCTION);
const ENABLE_DEMO = resolveDemoEnabled(process.env.ENABLE_DEMO, IS_PRODUCTION);
const DEMO_USER_IDS = new Set(["doc-1", "pat-1", "pat-2", "pat-3", "admin-1"]);
const DEMO_ACCOUNT_EMAILS = new Set([
  "doctor@medical.ai",
  "patient@medical.ai",
  "sarah@medical.ai",
  "ali@medical.ai",
  "admin@medical.ai"
]);

// Validate production secrets - warn if using placeholders
if (GEMINI_API_KEY === "MY_GEMINI_API_KEY" || GEMINI_API_KEY.length < 20) {
  console.warn("⚠️ GEMINI_API_KEY is using a placeholder or is too short. Set it in .env for real functionality.");
}
if (MONGODB_URI.includes("change-this") || MONGODB_URI.includes(":your_password_")) {
  console.warn("⚠️ MONGODB_URI uses placeholder values. Update with real credentials for MongoDB connectivity.");
}

// ==========================================
// MongoDB Connection
// ==========================================
let dbConnection = null;

async function connectDB() {
  try {
    dbConnection = await mongoose.connect(MONGODB_URI || "mongodb://localhost:27017/ai-doctor");
    console.log("MongoDB connected successfully");
  } catch (error) {
    console.error("MongoDB connection error:", error);
    // Continue in demo mode if MongoDB fails
    dbConnection = { connection: { on: () => {} } };
  }
}

connectDB().catch(console.error);

// ==========================================
// MongoDB Models
// ==========================================
const Doctor = mongoose.models.Doctor || mongoose.model("Doctor", new mongoose.Schema({}));
const Patient = mongoose.models.Patient || mongoose.model("Patient", new mongoose.Schema({}));
const Specialty = mongoose.models.Specialty || mongoose.model("Specialty", new mongoose.Schema({}));
const MedicalExamination = mongoose.models.MedicalExamination || mongoose.model("MedicalExamination", new mongoose.Schema({}));
const MedicalReport = mongoose.models.MedicalReport || mongoose.model("MedicalReport", new mongoose.Schema({}));
const Diagnosis = mongoose.models.Diagnosis || mongoose.model("Diagnosis", new mongoose.Schema({}));
const Notification = mongoose.models.Notification || mongoose.model("Notification", new mongoose.Schema({}));
const Appointment = mongoose.models.Appointment || mongoose.model("Appointment", new mongoose.Schema({}));
const Prescription = mongoose.models.Prescription || mongoose.model("Prescription", new mongoose.Schema({}));
const Referral = mongoose.models.Referral || mongoose.model("Referral", new mongoose.Schema({}));
const FollowUp = mongoose.models.FollowUp || mongoose.model("FollowUp", new mongoose.Schema({}));
const AIModel = mongoose.models.AIModel || mongoose.model("AIModel", new mongoose.Schema({}));

// ==========================================
// Express app setup
// ==========================================
const app = express();
const httpServer = http.createServer(app);
const io = new SocketIOServer(httpServer, {
  cors: { origin: "*" }
});
io.use((socket, next) => {
  const token = socket.handshake.auth?.token;
  const payload = typeof token === "string" ? verifyToken(token) : null;
  if (!payload) return next(new Error("Authentication required."));

  findUserById(payload.sub).then(user => {
    if (!user) return next(new Error("Invalid user."));
    socket.data.userId = user.id;
    socket.data.userRole = user.role;
    socket.data.userName = user.name;
    socket.data.authExpiresAt = payload.exp;
    Promise.resolve(socket.join(user.id)).then(() => next()).catch(next);
  }).catch(error => {
    console.error("Socket authentication failed.", error);
    next(new Error("Authentication failed."));
  });
});
const ENV_PORT = process.env.PORT ? Number(process.env.PORT) : undefined;
const CLI_PORT_INDEX = process.argv.indexOf("--port");
const CLI_PORT = CLI_PORT_INDEX !== -1 ? Number(process.argv[CLI_PORT_INDEX + 1]) : undefined;
const PORT = ENV_PORT || CLI_PORT || 3000;

app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true, parameterLimit: 50000 }));

// Initialize Gemini Client
const apiKey = process.env.GEMINI_API_KEY;
let ai: GoogleGenAI | null = null;
if (apiKey && apiKey !== "MY_GEMINI_API_KEY") {
  ai = new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: { headers: { "User-Agent": "aistudio-build" } }
  });
  console.log("Gemini AI client successfully initialized server-side.");
} else {
  console.log("Gemini API key is not set or using placeholder. Running in demonstration/simulation mode.");
}

// ==========================================
// IN-MEMORY CLINICAL DATA STORE (Preloaded)
// ==========================================

const voiceCalls: VoiceCallRecord[] = [];
const diagnosisReviews: DiagnosisReview[] = [];

const defaultSpecialties = [
  ["cardiology", "طب القلب", "Cardiology"],
  ["neurology", "طب الأعصاب", "Neurology"],
  ["dermatology", "طب الجلدية", "Dermatology"],
  ["pediatrics", "طب الأطفال", "Pediatrics"],
  ["orthopedics", "طب العظام", "Orthopedics"],
  ["ophthalmology", "طب العيون", "Ophthalmology"],
  ["internal-medicine", "الباطنة العامة", "Internal Medicine"],
  ["general-surgery", "الجراحة العامة", "General Surgery"],
  ["psychiatry", "الطب النفسي", "Psychiatry"],
  ["dentistry", "طب الأسنان", "Dentistry"],
  ["ent", "الأنف والأذن والحنجرة", "ENT"],
  ["urology", "المسالك البولية", "Urology"],
  ["gynecology", "النساء والتوليد", "Gynecology and Obstetrics"],
  ["oncology", "الأورام", "Oncology"],
  ["endocrinology", "الغدد الصماء", "Endocrinology"],
  ["gastroenterology", "الجهاز الهضمي", "Gastroenterology"],
  ["pulmonology", "الصدر والجهاز التنفسي", "Pulmonology"],
  ["nephrology", "الكلى", "Nephrology"],
  ["radiology", "الأشعة", "Radiology"],
  ["emergency", "الطوارئ", "Emergency Medicine"],
  ["family-medicine", "طب الأسرة", "Family Medicine"],
  ["infectious-diseases", "الأمراض المعدية", "Infectious Diseases"],
  ["rheumatology", "الروماتيزم", "Rheumatology"],
  ["hematology", "أمراض الدم", "Hematology"]
].map(([id, nameAr, nameEn]) => ({ id, nameAr, nameEn, active: true })) as Array<{ id: string; nameAr: string; nameEn: string; active: boolean }>;

let specialties = [...defaultSpecialties];
let notifications: any[] = [];
let auditLogs: any[] = [];
let doctorVerifications: any[] = [];

const SPECIALTY_KEYS = [
  "cardiology",
  "pulmonology",
  "orthopedics",
  "neurology",
  "dermatology",
  "radiology",
  "ophthalmology",
  "gastroenterology",
  "general"
] as const;

const specialtyKeyByLabel: Record<string, string> = {
  "القلب والأوعية الدموية": "cardiology",
  "الصدر والرئة": "pulmonology",
  "العظام": "orthopedics",
  "المخ والأعصاب": "neurology",
  "الجلدية": "dermatology",
  "الأشعة": "radiology",
  "العيون": "ophthalmology",
  "الجهاز الهضمي": "gastroenterology",
  "الباطنة العامة": "general",
  "طب الرئة": "pulmonology",
  "جراحة العظام والمفاصل": "orthopedics",
  "طب القلب": "cardiology"
};

const users: User[] = IS_PRODUCTION ? [] : [
  {
    id: "doc-1",
    email: "doctor@medical.ai",
    name: "د. أحمد إبراهيم",
    role: UserRole.DOCTOR,
    avatarUrl: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=120&auto=format&fit=crop",
    specialty: "أخصائي أمراض الصدر والرئة",
    verificationStatus: "pending",
    phone: "01002345678"
  },
  {
    id: "pat-1",
    email: "patient@medical.ai",
    name: "محمود شاهين",
    role: UserRole.PATIENT,
    avatarUrl: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=120&auto=format&fit=crop",
    age: 24,
    gender: "ذكر",
    phone: "01223456789",
    assignedDoctorIds: ["doc-1"]
  },
  {
    id: "pat-2",
    email: "sarah@medical.ai",
    name: "سارة أحمد",
    role: UserRole.PATIENT,
    avatarUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=120&auto=format&fit=crop",
    age: 35,
    gender: "أنثى",
    phone: "01119876543",
    assignedDoctorIds: ["doc-1"]
  },
  {
    id: "pat-3",
    email: "ali@medical.ai",
    name: "علي رضا",
    role: UserRole.PATIENT,
    avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=120&auto=format&fit=crop",
    age: 62,
    gender: "ذكر",
    phone: "01554321098",
    assignedDoctorIds: ["doc-1"]
  },
  {
    id: "admin-1",
    email: "admin@medical.ai",
    name: "م. كريم مصطفى",
    role: UserRole.ADMIN,
    avatarUrl: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?q=80&w=120&auto=format&fit=crop"
  }
];

const scans: MedicalScan[] = IS_PRODUCTION ? [] : [
  {
    id: "scan-101",
    patientId: "pat-3",
    patientName: "علي رضا",
    patientAge: 62,
    patientGender: "ذكر",
    doctorName: "د. أحمد إبراهيم",
    scanType: ScanType.XRAY,
    uploadedAt: new Date(Date.now() - 3600000 * 48).toISOString(),
    status: ScanStatus.COMPLETED,
    imageUrl: "https://images.unsplash.com/photo-1559757175-5700dde675bc?q=80&w=300&auto=format&fit=crop",
    result: {
      diagnosis: "التهاب رئوي حاد (Pneumonia)",
      confidence: 97,
      normalConfidence: 3,
      reportArabic: "يوجد اشتباه كبير بالتهاب رئوي حاد يغطي الفص السفلي من الرئة اليمنى مع زيادة واضحة في كثافة الأنسجة الرئوية (Infiltration). يوصى ببدء العلاج بالمضادات الحيوية المناسبة فوراً تحت إشراف الطبيب الرئيسي.",
      findings: [
        "تكثف رئوي واضح في الفص السفلي الأيمن.",
        "ارتشاح بكتيري طفيف في الأنسجة المحيطة.",
        "تضخم خفيف في اللمفاويات الهلالية."
      ],
      recommendedSpecialty: "أخصائي أمراض الصدر والرئة",
      severity: Severity.CRITICAL,
      recommendations: [
        "سرعة التوجه لأخصائي الصدر لبدء بروتوكول العلاج.",
        "عمل عينة بصاق لمعرفة نوع الميكروب.",
        "الراحة التامة واستخدام موسعات الشعب الهوائية ومخفضات الحرارة."
      ]
    }
  },
  {
    id: "scan-102",
    patientId: "pat-1",
    patientName: "محمود شاهين",
    patientAge: 24,
    patientGender: "ذكر",
    doctorName: "د. أحمد إبراهيم",
    scanType: ScanType.MRI,
    uploadedAt: new Date(Date.now() - 3600000 * 24).toISOString(),
    status: ScanStatus.COMPLETED,
    imageUrl: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?q=80&w=300&auto=format&fit=crop",
    result: {
      diagnosis: "ورم حميد طفيف في الفص الصدغي الأيسر (Mild Meningioma)",
      confidence: 89,
      normalConfidence: 11,
      reportArabic: "أظهرت أشعة الرنين المغناطيسي وجود كتلة صغيرة متمايزة ومحددة بدقة في المنطقة الجانبية الصدغية اليسرى، ترجح بشكل كبير ورم سحائي حميد (Meningioma) صغير الحجم.",
      findings: [
        "وجود آفة كتلية صلبة دائرية بطول 1.2 سم.",
        "عدم وجود ارتشاح دماغي محيط بالكتلة.",
        "ضغط ضئيل جداً على البطين الجانبي الأيسر."
      ],
      recommendedSpecialty: "أخصائي جراحة المخ والأعصاب",
      severity: Severity.MODERATE,
      recommendations: [
        "متابعة دورية بأشعة الرنين كل 6 أشهر لرصد حجم الكتلة.",
        "استشارة طبيب المخ والأعصاب لفحص المنعكسات الحيوية.",
        "عدم القلق والتوتر فالحالة مستقرة تماماً وحميدة."
      ]
    }
  },
  {
    id: "scan-103",
    patientId: "pat-2",
    patientName: "سارة أحمد",
    patientAge: 35,
    patientGender: "أنثى",
    doctorName: "د. أحمد إبراهيم",
    scanType: ScanType.CT,
    uploadedAt: new Date(Date.now() - 3600000 * 12).toISOString(),
    status: ScanStatus.COMPLETED,
    imageUrl: "https://images.unsplash.com/photo-1559757117-5740d121b8c2?q=80&w=300&auto=format&fit=crop",
    result: {
      diagnosis: "التهاب حاد في الجيوب الأنفية (Acute Sinusitis)",
      confidence: 94,
      normalConfidence: 6,
      reportArabic: "توضح لقطات الأشعة المقطعية انسداداً شبه كامل في الجيب الأنفي الجبهي الأيسر مع سماكة واضحة في الغشاء المخاطي المبطن وتجمع بسيط للسوائل.",
      findings: [
        "سماكة جدار المخاط في التجويف الجبهي الأيسر.",
        "تراكم سوائل منخفض الكثافة داخل الجيب الأنفي.",
        "تضخم طفيف في الرفوف الأنفية."
      ],
      recommendedSpecialty: "تخصص أنف وأذن وحنجرة",
      severity: Severity.MILD,
      recommendations: [
        "استخدام غسول أنفي بانتظام لتصريف السوائل.",
        "مضاد حيوي ومضاد للاحتقان مناسب بوصفة طبية.",
        "تجنب التعرض للأتربة والروائح النفاذة."
      ]
    }
  },
  {
    id: "scan-104",
    patientId: "pat-1",
    patientName: "محمود شاهين",
    patientAge: 24,
    patientGender: "ذكر",
    doctorName: "د. أحمد إبراهيم",
    scanType: ScanType.XRAY,
    uploadedAt: new Date(Date.now() - 3600000 * 2).toISOString(),
    status: ScanStatus.COMPLETED,
    imageUrl: "https://images.unsplash.com/photo-1559757175-5700dde675bc?q=80&w=300&auto=format&fit=crop",
    result: {
      diagnosis: "رئتان سليمتان تماماً (Normal Chest Findings)",
      confidence: 98,
      normalConfidence: 98,
      reportArabic: "أشعة الصدر بالأشعة السينية تقع تماماً في النطاق الطبيعي. مجال الرئة ممتد ومهوى بالكامل.",
      findings: [
        "حقول رئوية نظيفة وخالية من أي تكثف أو ارتشاح.",
        "حجم القلب والوعاء الدموي الرئيسي سليم وضمن المعدل الطبيعي.",
        "سلامة واضحة للحجاب الحاجز والزوايا الضلعية البلورية."
      ],
      recommendedSpecialty: "لا يوجد (سليم تماماً)",
      severity: Severity.NORMAL,
      recommendations: [
        "الاستمرار في ممارسة نمط حياة صحي والرياضة بانتظام.",
        "تجنب التدخين بجميع أنواعه للمحافظة على سلامة الرئتين.",
        "شرب كميات كافية من المياه يومياً."
      ]
    }
  }
];

// ==========================================
// Data persistence, JWT, and authorization
// ==========================================

const dataDir = process.env.DATA_DIR
  ? path.resolve(process.env.DATA_DIR)
  : path.join(process.cwd(), "data");
const usersFile = path.join(dataDir, "users.json");
const scansFile = path.join(dataDir, "scans.json");
const callsFile = path.join(dataDir, "calls.json");
const diagnosisReviewsFile = path.join(dataDir, "diagnosis-reviews.json");
const notificationsFile = path.join(dataDir, "notifications.json");
const auditLogsFile = path.join(dataDir, "audit-logs.json");
const doctorVerificationsFile = path.join(dataDir, "doctor-verifications.json");

function persistJson(filePath: string, value: unknown) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, JSON.stringify(value, null, 2), "utf8");
}

if (ENABLE_DEMO) {
  for (const user of users as any[]) {
    if (!user.passwordHash) {
      user.passwordHash = bcrypt.hashSync("123456", 10);
    }
  }
}
try {
  if (fs.existsSync(usersFile)) {
    const storedUsers = JSON.parse(fs.readFileSync(usersFile, "utf8"));
    if (Array.isArray(storedUsers)) {
      for (const storedUser of storedUsers) {
        const existing = users.find(u => u.id === storedUser.id);
        if (existing) {
          Object.assign(existing as any, storedUser);
        } else {
          users.push(storedUser);
        }
      }
    }
  }
} catch (error) {
  console.error("تعذر قراءة ملف المستخدمين:", error);
}
for (const user of users as any[]) {
  if (user.role !== UserRole.DOCTOR) continue;
  const hasApprovalEvidence =
    typeof user.reviewedBy === "string" &&
    !!user.reviewedBy.trim() &&
    typeof user.approvedAt === "string" &&
    !Number.isNaN(Date.parse(user.approvedAt));
  if (user.verificationStatus === "verified" && hasApprovalEvidence) {
    user.verificationStatus = "approved";
  } else if (
    !user.verificationStatus ||
    user.verificationStatus === "verified" ||
    (user.verificationStatus === "approved" && !hasApprovalEvidence)
  ) {
    user.verificationStatus = "pending";
  }
}
persistJson(usersFile, users);
try {
  if (fs.existsSync(scansFile)) {
    const storedScans = JSON.parse(fs.readFileSync(scansFile, "utf8"));
    if (Array.isArray(storedScans)) {
      for (const storedScan of storedScans) {
        if (!scans.some(scan => scan.id === storedScan.id)) scans.push(storedScan);
      }
    }
  }
} catch (error) {
  console.error("تعذر قراءة ملف الفحوصات:", error);
}
persistJson(scansFile, scans);
try {
  if (fs.existsSync(callsFile)) {
    const storedCalls = JSON.parse(fs.readFileSync(callsFile, "utf8"));
    if (Array.isArray(storedCalls)) {
      for (const storedCall of storedCalls) {
        if (!voiceCalls.some(call => call.id === storedCall.id)) voiceCalls.push(storedCall);
      }
    }
  }
} catch (error) {
  console.error("تعذر قراءة ملف المكالمات:", error);
}
try {
  if (fs.existsSync(notificationsFile)) {
    const storedNotifications = JSON.parse(fs.readFileSync(notificationsFile, "utf8"));
    if (Array.isArray(storedNotifications)) notifications = storedNotifications;
  }
} catch (error) {
  console.error("تعذر قراءة ملف الإشعارات:", error);
}
try {
  if (fs.existsSync(auditLogsFile)) {
    const storedAuditLogs = JSON.parse(fs.readFileSync(auditLogsFile, "utf8"));
    if (Array.isArray(storedAuditLogs)) auditLogs = storedAuditLogs;
  }
} catch (error) {
  console.error("تعذر قراءة سجل التدقيق:", error);
}
try {
  if (fs.existsSync(doctorVerificationsFile)) {
    const storedVerifications = JSON.parse(fs.readFileSync(doctorVerificationsFile, "utf8"));
    if (Array.isArray(storedVerifications)) doctorVerifications = storedVerifications;
  }
} catch (error) {
  console.error("تعذر قراءة طلبات توثيق الأطباء:", error);
}
persistJson(doctorVerificationsFile, doctorVerifications);
try {
  if (fs.existsSync(diagnosisReviewsFile)) {
    const storedReviews = JSON.parse(fs.readFileSync(diagnosisReviewsFile, "utf8"));
    if (Array.isArray(storedReviews)) {
      for (const storedReview of storedReviews) {
        if (!diagnosisReviews.some(review => review.id === storedReview.id)) {
          diagnosisReviews.push(storedReview);
        }
      }
    }
  }
} catch (error) {
  console.error("تعذر قراءة سجل مراجعات التشخيص:", error);
}

let mongoEnabled = Boolean(MONGODB_URI) && process.env.DISABLE_MONGODB !== "true";

const userSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  passwordHash: { type: String, required: true, select: false },
  name: { type: String, required: true },
  role: { type: String, enum: Object.values(UserRole), required: true },
  avatarUrl: String,
  specialty: String,
  specialtyLabel: String,
  phone: String,
  age: Number,
  gender: String,
  specialties: [String],
  qualifications: String,
  university: String,
  yearsOfExperience: Number,
  certifications: [String],
  professionalAchievements: String,
  description: String,
  areasOfExpertise: [String],
  languages: [String],
  availability: Object,
  assignedDoctorIds: { type: [String], default: [] },
  verificationStatus: { type: String, enum: ["pending", "approved", "verified", "rejected", "suspended"], default: "pending" },
  reviewedBy: String,
  reviewedByName: String,
  reviewedAt: String,
  approvedAt: String,
  rejectedAt: String,
  rejectionReason: String
}, { timestamps: true });

const auditLogSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  actorId: { type: String, required: true, index: true },
  actorName: { type: String, required: true },
  actorRole: { type: String, required: true },
  action: { type: String, required: true, index: true },
  entity: { type: String, required: true },
  entityId: { type: String, required: true },
  ipAddress: String,
  userAgent: String,
  createdAt: { type: String, required: true, index: true }
}, { timestamps: false });

const scanSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  patientId: String,
  patientName: String,
  patientAge: Number,
  patientGender: String,
  doctorName: String,
  scanType: String,
  specialty: String,
  kind: String,
  uploadedAt: String,
  imageUrl: String,
  status: String,
  result: Object,
  typeMismatchWarning: String,
  diagnosisSource: String,
  approvalStatus: { type: String, enum: ["pending", "approved", "rejected"], default: "pending" },
  reviewedBy: String,
  reviewedByName: String,
  reviewedAt: String
}, { timestamps: true });

const diagnosisReviewSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  scanId: { type: String, required: true, index: true },
  patientId: { type: String, required: true, index: true },
  reviewerId: { type: String, required: true },
  reviewerName: { type: String, required: true },
  status: { type: String, enum: ["approved", "rejected", "additional_information_required"], required: true },
  result: { type: Object, required: true },
  medicalObservations: String,
  doctorNotes: String,
  additionalTests: [String],
  prescriptionReference: String,
  reviewedAt: { type: String, required: true }
}, { timestamps: true });

const callSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  patientId: String,
  doctorId: String,
  date: String,
  audioUrl: String,
  transcription: String,
  summary: String
}, { timestamps: true });

const specialtySchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  nameAr: { type: String, required: true },
  nameEn: { type: String, required: true },
  active: { type: Boolean, default: true }
}, { timestamps: true });

const doctorVerificationSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  doctorId: { type: String, required: true, index: true },
  doctorName: { type: String, required: true },
  email: { type: String, required: true },
  specialty: { type: String, required: true },
  specialtyLabel: { type: String, required: true },
  licenseNumber: { type: String, required: true },
  professionalInfo: { type: String, required: true },
  yearsOfExperience: { type: Number, default: 0 },
  documents: [{
    name: { type: String, required: true },
    mimeType: { type: String, required: true },
    dataUrl: { type: String, required: true },
    uploadedAt: { type: String, required: true }
  }],
  status: {
    type: String,
    enum: ["pending", "under_review", "approved", "rejected", "more_info"],
    default: "pending",
    index: true
  },
  reviewerId: String,
  reviewerName: String,
  reviewerNote: String,
  rejectionReason: String,
  submittedAt: { type: String, required: true },
  updatedAt: { type: String, required: true },
  decisions: [{
    action: { type: String, enum: ["submitted", "under_review", "approved", "rejected", "more_info"], required: true },
    adminId: String,
    adminName: String,
    note: String,
    reason: String,
    createdAt: { type: String, required: true }
  }]
}, { timestamps: false });

const notificationSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  dedupeKey: { type: String, unique: true, sparse: true },
  recipientId: { type: String, required: true, index: true },
  type: { type: String, required: true },
  title: { type: String, required: true },
  message: { type: String, required: true },
  relatedEntity: String,
  relatedId: String,
  read: { type: Boolean, default: false },
  createdAt: { type: String, required: true }
}, { timestamps: true });

const conversationSchema = new mongoose.Schema({
  patientId: { type: String, required: true, unique: true },
  messages: [{
    id: String,
    senderId: String,
    senderRole: { type: String, enum: ["doctor", "patient"] },
    recipientDoctorId: String,
    text: String,
    sentAt: String
  }],
  readByDoctorAt: String,
  readByPatientAt: String
}, { timestamps: true });

const UserModel: any = mongoose.models.MedicalUser || mongoose.model("MedicalUser", userSchema);
const MedicalScanModel: any = mongoose.models.MedicalScan || mongoose.model("MedicalScan", scanSchema);
const DiagnosisReviewModel: any = mongoose.models.DiagnosisReview || mongoose.model("DiagnosisReview", diagnosisReviewSchema);
const VoiceCallModel: any = mongoose.models.VoiceCall || mongoose.model("VoiceCall", callSchema);
const ConversationModel: any = mongoose.models.Conversation || mongoose.model("Conversation", conversationSchema);
const SpecialtyModel: any = mongoose.models.MedicalSpecialty || mongoose.model("MedicalSpecialty", specialtySchema);
const NotificationModel: any = mongoose.models.MedicalNotification || mongoose.model("MedicalNotification", notificationSchema);
const AuditLogModel: any = mongoose.models.MedicalAuditLog || mongoose.model("MedicalAuditLog", auditLogSchema);
const DoctorVerificationModel: any = mongoose.models.DoctorVerification || mongoose.model("DoctorVerification", doctorVerificationSchema);

async function connectDatabase() {
  if (!mongoEnabled) return;
  await mongoose.connect(MONGODB_URI);
  if (ENABLE_DEMO && await UserModel.countDocuments() === 0) {
    const seedPassword = await bcrypt.hash("123456", 12);
    await UserModel.insertMany(users.map(user => ({
      ...user,
      passwordHash: seedPassword
    })));
  }
  if (ENABLE_DEMO && await MedicalScanModel.countDocuments() === 0 && scans.length) {
    await MedicalScanModel.insertMany(scans);
  }
  const existingDoctors = await UserModel.find({ role: UserRole.DOCTOR })
    .select("id verificationStatus reviewedBy approvedAt")
    .lean();
  for (const doctor of existingDoctors) {
    const hasApprovalEvidence =
      typeof doctor.reviewedBy === "string" &&
      !!doctor.reviewedBy.trim() &&
      typeof doctor.approvedAt === "string" &&
      !Number.isNaN(Date.parse(doctor.approvedAt));
    let migratedStatus: string | undefined;
    if (doctor.verificationStatus === "verified") {
      migratedStatus = hasApprovalEvidence ? "approved" : "pending";
    } else if (
      !doctor.verificationStatus ||
      (doctor.verificationStatus === "approved" && !hasApprovalEvidence)
    ) {
      migratedStatus = "pending";
    }
    if (migratedStatus && migratedStatus !== doctor.verificationStatus) {
      await UserModel.updateOne(
        { id: doctor.id, role: UserRole.DOCTOR },
        { $set: { verificationStatus: migratedStatus } }
      );
    }
  }
  if (await VoiceCallModel.countDocuments() === 0 && voiceCalls.length) {
    await VoiceCallModel.insertMany(voiceCalls);
  }
  if (await SpecialtyModel.countDocuments() === 0) {
    await SpecialtyModel.insertMany(defaultSpecialties);
  } else {
    specialties = await SpecialtyModel.find().lean() as any;
  }
  console.log("MongoDB connected successfully.");
}

function base64Url(value: Buffer | string) {
  return Buffer.from(value).toString("base64").replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");
}

function signToken(userId: string) {
  const header = base64Url(JSON.stringify({ alg: "HS256", typ: "JWT" }));
  const payload = base64Url(JSON.stringify({ sub: userId, exp: Math.floor(Date.now() / 1000) + 8 * 60 * 60 }));
  const signature = crypto.createHmac("sha256", JWT_SECRET).update(`${header}.${payload}`).digest("base64")
    .replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");
  return `${header}.${payload}.${signature}`;
}

function verifyToken(token: string): { sub: string; exp: number } | null {
  const parts = token.split(".");
  if (parts.length !== 3) return null;
  const signature = crypto.createHmac("sha256", JWT_SECRET).update(`${parts[0]}.${parts[1]}`).digest("base64")
    .replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");
  const supplied = Buffer.from(parts[2]);
  const expected = Buffer.from(signature);
  if (supplied.length !== expected.length || !crypto.timingSafeEqual(supplied, expected)) return null;
  try {
    const payload = JSON.parse(Buffer.from(parts[1].replace(/-/g, "+").replace(/_/g, "/"), "base64").toString("utf8"));
    if (!payload.sub || !payload.exp || payload.exp < Math.floor(Date.now() / 1000)) return null;
    return payload;
  } catch {
    return null;
  }
}

async function findUserByEmail(email: string) {
  const normalizedEmail = email.toLowerCase();
  if (IS_PRODUCTION && DEMO_ACCOUNT_EMAILS.has(normalizedEmail)) return null;
  if (mongoEnabled) {
    const doc = await UserModel.findOne({ email: normalizedEmail }).select("+passwordHash").lean();
    if (!doc) return null;
    return { ...doc, passwordHash: doc.passwordHash } as any;
  }
  return users.find(u => u.email.toLowerCase() === normalizedEmail) as any;
}

async function findUserById(id: string) {
  if (IS_PRODUCTION && DEMO_USER_IDS.has(id)) return null;
  if (mongoEnabled) return await UserModel.findOne({ id }).lean();
  return users.find(u => u.id === id) || null;
}

async function findPatientById(id: string) {
  if (IS_PRODUCTION && DEMO_USER_IDS.has(id)) return null;
  if (mongoEnabled) {
    return await UserModel.findOne({ id, role: UserRole.PATIENT }).lean();
  }
  return users.find(u => u.id === id && u.role === UserRole.PATIENT) || null;
}

function isDoctorApproved(authUser: any): boolean {
  return authUser?.role === UserRole.DOCTOR &&
    authUser.verificationStatus === "approved" &&
    typeof authUser.reviewedBy === "string" &&
    !!authUser.reviewedBy.trim() &&
    typeof authUser.approvedAt === "string" &&
    !Number.isNaN(Date.parse(authUser.approvedAt));
}

async function hasPatientAccess(authUser: any, patientId: string): Promise<boolean> {
  if (authUser?.role === UserRole.DOCTOR && !isDoctorApproved(authUser)) return false;
  const patient = await findPatientById(patientId);
  return !!patient && canAccessPatient(authUser, patient);
}

function doctorApprovalStatus(user: any): "pending" | "approved" | "rejected" | "suspended" {
  if (isDoctorApproved(user)) return "approved";
  if (user?.verificationStatus === "rejected" || user?.verificationStatus === "suspended") {
    return user.verificationStatus;
  }
  return "pending";
}

async function findAssignedPatients(authUser: any): Promise<any[]> {
  if (authUser.role === UserRole.ADMIN) {
    return mongoEnabled
      ? await UserModel.find({
        role: UserRole.PATIENT,
        ...(IS_PRODUCTION ? { id: { $nin: [...DEMO_USER_IDS] } } : {})
      }).lean()
      : users.filter(user => user.role === UserRole.PATIENT && !(IS_PRODUCTION && DEMO_USER_IDS.has(user.id)));
  }
  if (authUser.role !== UserRole.DOCTOR) return [];
  if (!isDoctorApproved(authUser)) return [];
  return mongoEnabled
    ? await UserModel.find({
      role: UserRole.PATIENT,
      assignedDoctorIds: authUser.id,
      ...(IS_PRODUCTION ? { id: { $nin: [...DEMO_USER_IDS] } } : {})
    }).lean()
    : users.filter(user => {
      if (user.role !== UserRole.PATIENT) return false;
      if (IS_PRODUCTION && DEMO_USER_IDS.has(user.id)) return false;
      return canAccessPatient(authUser, user as any);
    });
}

function normalizeSpecialtyValue(value: unknown): string {
  return String(value || "")
    .toLowerCase()
    .replace(/أخصائي\s*/g, "")
    .replace(/أمراض\s*/g, "")
    .replace(/طب\s*/g, "")
    .replace(/[^\p{L}\p{N}]+/gu, "")
    .trim();
}

function isScanAccessibleToDoctor(authUser: any, scan: any): boolean {
  if (authUser.role !== UserRole.DOCTOR) return true;
  if (!isDoctorApproved(authUser)) return false;

  if (typeof scan.specialty === "string" && scan.specialty.trim()) {
    if (authUser.specialty === scan.specialty) return true;
  }

  const doctorSpecialties = [
    authUser.specialty,
    ...(Array.isArray(authUser.specialties) ? authUser.specialties : [])
  ].filter(Boolean).map(normalizeSpecialtyValue);

  const scanSpecialties = [
    scan.specialty,
    scan.result?.recommendedSpecialty
  ].filter(Boolean).map(normalizeSpecialtyValue);

  return scanSpecialties.some(scanSpecialty =>
    doctorSpecialties.some(doctorSpecialty =>
      !!doctorSpecialty && !!scanSpecialty &&
      (doctorSpecialty.includes(scanSpecialty) || scanSpecialty.includes(doctorSpecialty))
    )
  );
}

async function requireAuth(req: express.Request, res: express.Response, next: express.NextFunction) {
  const header = req.header("Authorization");
  const token = header?.startsWith("Bearer ") ? header.slice(7) : null;
  const payload = token ? verifyToken(token) : null;
  if (!payload) return res.status(401).json({ error: "يجب تسجيل الدخول أولاً." });
  const user = await findUserById(payload.sub);
  if (!user) return res.status(401).json({ error: "الجلسة غير صالحة." });
  (req as express.Request & { authUser?: any }).authUser = user;
  next();
}

function requireRoles(...roles: UserRole[]) {
  return (req: express.Request, res: express.Response, next: express.NextFunction) => {
    const authUser = (req as express.Request & { authUser?: any }).authUser;
    if (!authUser || !roles.includes(authUser.role as UserRole)) {
      return res.status(403).json({ error: "ليس لديك صلاحية لتنفيذ هذا الإجراء." });
    }
    next();
  };
}

function requireApprovedDoctor(req: express.Request, res: express.Response, next: express.NextFunction) {
  const authUser = (req as express.Request & { authUser?: any }).authUser;
  if (!authUser) {
    return res.status(401).json({ error: "يجب تسجيل الدخول أولاً." });
  }
  if (authUser.role === UserRole.ADMIN) {
    next();
    return;
  }
  if (authUser.role !== UserRole.DOCTOR) {
    return res.status(403).json({ error: "هذه الخدمة متاحة للأطباء المعتمدين فقط." });
  }
  if (!isDoctorApproved(authUser)) {
    const status = authUser.verificationStatus === "rejected"
      ? "مرفوض"
      : authUser.verificationStatus === "suspended"
        ? "معلّق"
        : "قيد المراجعة";
    return res.status(403).json({
      error: `حسابك الطبي ${status} ولا يملك صلاحية الوصول إلى بيانات المرضى.`,
      approvalStatus: authUser.verificationStatus === "verified" ? "approved" : authUser.verificationStatus
    });
  }
  next();
}

function publicUser(user: any) {
  if (!user) return user;
  const { passwordHash, password, ...safe } = user;
  if (safe.role === UserRole.DOCTOR) safe.verificationStatus = doctorApprovalStatus(safe);
  return safe;
}

// ==========================================
// Authentication Endpoints
// ==========================================

app.post("/api/auth/login", async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: "البريد الإلكتروني وكلمة المرور مطلوبان." });
  }

  try {
    const user = await findUserByEmail(email) as any;
    if (!user) return res.status(401).json({ error: "اسم المستخدم غير موجود أو كلمة المرور خاطئة." });
    const hash = user.passwordHash || (user as any).password;
    if (!hash || !(await bcrypt.compare(password, hash))) {
      return res.status(401).json({ error: "اسم المستخدم غير موجود أو كلمة المرور خاطئة." });
    }
    await createAuditLog(req, user, "login", "user", user.id);
    res.json({ token: signToken(user.id), user: publicUser(user) });
  } catch (error) {
    console.error("Login failed:", error);
    res.status(500).json({ error: "تعذر تسجيل الدخول حالياً." });
  }
});

app.get("/api/auth/me", requireAuth as any, async (req, res) => {
  const authUser = (req as express.Request & { authUser?: any }).authUser;
  res.json(publicUser(authUser));
});

app.post("/api/auth/register", async (req, res) => {
  const { name, email, password, role, age, gender, phone, specialty, specialtyLabel } = req.body;
  if (!name || !email || !password || !role) {
    return res.status(400).json({ error: "يرجى تعبئة جميع الحقول المطلوبة للتسجيل." });
  }
  if (!Object.values(UserRole).includes(role as UserRole)) {
    return res.status(400).json({ error: "نوع الحساب غير صالح." });
  }
  if (password.length < 6) {
    return res.status(400).json({ error: "كلمة المرور يجب أن تكون 6 أحرف على الأقل." });
  }

  if (role === UserRole.ADMIN) {
    return res.status(403).json({ error: "لا يمكن إنشاء حساب مسؤول مباشرة." });
  }
  const doctorSpecialtyLabel = String(specialtyLabel || specialty || "").trim();
  if (role === UserRole.DOCTOR && !doctorSpecialtyLabel) {
    return res.status(400).json({ error: "التخصص الطبي مطلوب عند التسجيل كطبيب." });
  }

  try {
    if (await findUserByEmail(email)) return res.status(400).json({ error: "هذا البريد الإلكتروني مسجل بالفعل." });
    const passwordHash = await bcrypt.hash(password, 12);
    const newUser: User & { passwordHash: string; verificationStatus?: "pending" | "verified" | "rejected" } = {
      id: `u-${Date.now()}`,
      email: email.toLowerCase(),
      name,
      role: role as UserRole,
      avatarUrl: gender === "أنثى"
        ? "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=120&auto=format&fit=crop"
        : "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=120&auto=format&fit=crop",
      age: age ? Number(age) : undefined,
      gender,
      phone,
      specialtyLabel: role === UserRole.DOCTOR ? doctorSpecialtyLabel : undefined,
      specialty: role === UserRole.DOCTOR
        ? specialtyKeyByLabel[doctorSpecialtyLabel] || null
        : undefined,
      verificationStatus: role === UserRole.DOCTOR ? "pending" : undefined,
      passwordHash
    };

    if (mongoEnabled) {
      await UserModel.create(newUser);
    } else {
      users.push(newUser);
      persistJson(usersFile, users);
    }
    await createAuditLog(req, newUser, "register", "user", newUser.id);
    res.status(201).json({ token: signToken(newUser.id), user: publicUser(newUser) });
  } catch (error) {
    console.error("Registration failed:", error);
    res.status(500).json({ error: "تعذر إنشاء الحساب حالياً." });
  }
});

// One-click demo login (used by the Auth quick-login buttons)
// ⛔ CRITICAL FIX: Gate behind ENABLE_DEMO env var - disable in production
if (ENABLE_DEMO) {
  app.post("/api/auth/demo", async (req, res) => {
    try {
      const { role } = req.body || {};
      let demoUser: User | undefined;

      if (role === UserRole.DOCTOR) {
        demoUser = users.find(u => u.role === UserRole.DOCTOR);
      } else if (role === UserRole.ADMIN) {
        demoUser = users.find(u => u.role === UserRole.ADMIN);
      } else if (role === UserRole.PATIENT) {
        demoUser = users.find(u => u.role === UserRole.PATIENT);
      }

      if (!demoUser) {
        return res.status(404).json({ error: "حساب تجريبي غير متاح لهذا الدور." });
      }

      await createAuditLog(req, demoUser, "demo_login", "user", demoUser.id);
      res.json({ token: signToken(demoUser.id), user: publicUser(demoUser) });
    } catch (error) {
      console.error("Demo login audit failed:", error);
      res.status(500).json({ error: "تعذر تسجيل الدخول التجريبي حالياً." });
    }
  });
} else {
  app.post("/api/auth/demo", (_req, res) => {
    res.status(404).json({ error: "الدخول التجريبي غير متاح في هذه البيئة." });
  });
}

  app.use("/api", async (req, res, next) => {
    try {
      const header = req.header("Authorization");
      const token = header?.startsWith("Bearer ") ? header.slice(7) : null;
      const payload = token ? verifyToken(token) : null;
      if (!payload) return next();

      const authUser = await findUserById(payload.sub);
      if (!authUser || authUser.role !== UserRole.DOCTOR || isDoctorApproved(authUser)) {
        return next();
      }

      const isSelfService =
        (req.method === "GET" &&
          ["/auth/me", "/doctors/me", "/doctor-verifications/me", "/notifications"].includes(req.path)) ||
        (req.method === "POST" &&
          (req.path === "/doctor-verifications" || /^\/notifications\/[^/]+\/read$/.test(req.path))) ||
        (req.method === "PATCH" &&
          req.path === `/doctors/${encodeURIComponent(authUser.id)}`);
      if (isSelfService) {
        (req as express.Request & { authUser?: any }).authUser = authUser;
        return next();
      }

      const status = doctorApprovalStatus(authUser);
      return res.status(403).json({
        error: `حسابك الطبي ${status === "rejected" ? "مرفوض" : status === "suspended" ? "معلّق" : "قيد المراجعة"}، ومتاح لك فقط ملفك الشخصي وطلب التحقق حتى يعتمدك مسؤول.`,
        approvalStatus: status
      });
    } catch (error) {
      next(error);
    }
  });

// ==========================================
// Medical Specialties
// ==========================================

app.get("/api/specialties", requireAuth as any, async (req, res) => {
  if (mongoEnabled) {
    specialties = await SpecialtyModel.find({ active: true }).sort({ nameEn: 1 }).lean() as any;
  }
  res.json(specialties.filter(s => s.active));
});

app.post("/api/specialties", requireAuth as any, requireRoles(UserRole.ADMIN) as any, async (req, res) => {
  const { nameAr, nameEn, active = true } = req.body || {};
  if (!nameAr || !nameEn) {
    return res.status(400).json({ error: "اسم التخصص بالعربية والإنجليزية مطلوب." });
  }
  const specialty = {
    id: `specialty-${Date.now()}`,
    nameAr: String(nameAr).trim(),
    nameEn: String(nameEn).trim(),
    active: Boolean(active)
  };
  if (mongoEnabled) await SpecialtyModel.create(specialty);
  else specialties.push(specialty);
  res.status(201).json(specialty);
});

app.patch("/api/specialties/:id", requireAuth as any, requireRoles(UserRole.ADMIN) as any, async (req, res) => {
  const { id } = req.params;
  const updates: Record<string, unknown> = {};
  if (req.body.nameAr !== undefined) updates.nameAr = String(req.body.nameAr).trim();
  if (req.body.nameEn !== undefined) updates.nameEn = String(req.body.nameEn).trim();
  if (req.body.active !== undefined) updates.active = Boolean(req.body.active);
  if (mongoEnabled) {
    const updated = await SpecialtyModel.findOneAndUpdate({ id }, { $set: updates }, { new: true }).lean();
    if (!updated) return res.status(404).json({ error: "التخصص غير موجود." });
    return res.json(updated);
  }
  const specialty = specialties.find(s => s.id === id);
  if (!specialty) return res.status(404).json({ error: "التخصص غير موجود." });
  Object.assign(specialty, updates);
  res.json(specialty);
});

app.delete("/api/specialties/:id", requireAuth as any, requireRoles(UserRole.ADMIN) as any, async (req, res) => {
  const { id } = req.params;
  if (mongoEnabled) {
    const deleted = await SpecialtyModel.findOneAndUpdate({ id }, { $set: { active: false } }, { new: true }).lean();
    if (!deleted) return res.status(404).json({ error: "التخصص غير موجود." });
    return res.json({ success: true });
  }
  const specialty = specialties.find(s => s.id === id);
  if (!specialty) return res.status(404).json({ error: "التخصص غير موجود." });
  specialty.active = false;
  res.json({ success: true });
});

async function createNotification(
  recipientId: string,
  notification: Omit<any, "id" | "recipientId" | "createdAt" | "read" | "dedupeKey">
) {
  if (notification.type !== "verification") {
    const recipient = await findUserById(recipientId);
    if (recipient?.role === UserRole.DOCTOR && !isDoctorApproved(recipient)) return null;
  }
  // Build dedupe key from type + related entities to prevent duplicates
  const dedupeKeyParts: string[] = [notification.type];
  if (notification.relatedEntity) dedupeKeyParts.push(notification.relatedEntity);
  if (notification.relatedId) dedupeKeyParts.push(notification.relatedId);
  const dedupeKey = `${recipientId}:${dedupeKeyParts.join(":")}`;
  const existing = mongoEnabled
    ? await NotificationModel.findOne({ dedupeKey }).lean()
    : notifications.find(item => item.dedupeKey === dedupeKey);
  if (existing) return existing;

  const record = {
    id: `notification-${Date.now()}-${crypto.randomBytes(4).toString("hex")}`,
    recipientId,
    dedupeKey,
    read: false,
    createdAt: new Date().toISOString(),
    // Ensure all required fields exist with defaults
    type: notification.type || "general",
    title: notification.title || "",
    message: notification.message || "",
    // Extended fields for notification data structure
    patientId: notification.patientId,
    doctorId: notification.doctorId,
    scanId: notification.scanId,
    diagnosisReviewId: notification.diagnosisReviewId,
    // Read/unread status (default: false)
    read: false,
    // Additional structured details
    details: notification.details || {},
    // For backward compatibility with existing JSON format
    relatedEntity: notification.relatedEntity,
    relatedId: notification.relatedId
  };
  if (mongoEnabled) {
    try {
      await NotificationModel.create(record);
    } catch (error) {
      const code = error && typeof error === "object" ? (error as { code?: number }).code : undefined;
      if (code !== 11000) throw error;
      const duplicate = await NotificationModel.findOne({ dedupeKey }).lean();
      if (duplicate) return duplicate;
      throw error;
    }
  } else {
    notifications.unshift(record);
    try {
      persistJson(notificationsFile, notifications);
    } catch (error) {
      notifications.shift();
      throw error;
    }
  }
  io.to(recipientId).emit("notification:new", record);
  return record;
}

async function createAuditLog(
  req: express.Request,
  actor: any,
  action: string,
  entity: string,
  entityId: string
) {
  const record = {
    id: `audit-${Date.now()}-${crypto.randomBytes(4).toString("hex")}`,
    actorId: actor.id,
    actorName: actor.name,
    actorRole: actor.role,
    action,
    entity,
    entityId,
    ipAddress: req.ip,
    userAgent: req.get("user-agent")?.slice(0, 256),
    createdAt: new Date().toISOString()
  };
  if (mongoEnabled) {
    await AuditLogModel.create(record);
  } else {
    auditLogs.unshift(record);
    try {
      persistJson(auditLogsFile, auditLogs);
    } catch (error) {
      auditLogs.shift();
      throw error;
    }
  }
  return record;
}

async function auditChangeOrRespond(
  req: express.Request,
  res: express.Response,
  actor: any,
  action: string,
  entity: string,
  entityId: string
): Promise<boolean> {
  try {
    await createAuditLog(req, actor, action, entity, entityId);
    return true;
  } catch (error) {
    console.error(`Audit log persistence failed for ${action}:`, error);
    res.status(500).json({ error: "تم تنفيذ العملية لكن تعذر حفظ سجل التدقيق." });
    return false;
  }
}

app.get("/api/audit-logs", requireAuth as any, requireRoles(UserRole.ADMIN) as any, async (_req, res) => {
  const records = mongoEnabled
    ? await AuditLogModel.find().sort({ createdAt: -1 }).limit(100).lean()
    : auditLogs.slice(0, 100);
  res.json(records);
});

app.get("/api/notifications", requireAuth as any, async (req, res) => {
  const authUser = (req as express.Request & { authUser?: any }).authUser;
  let records = mongoEnabled
    ? await NotificationModel.find({ recipientId: authUser.id }).sort({ createdAt: -1 }).limit(100).lean()
    : notifications.filter(n => n.recipientId === authUser.id).sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 100);
  if (authUser.role === UserRole.DOCTOR && !isDoctorApproved(authUser)) {
    records = records.filter((record: any) => record.type === "verification");
  }
  res.json(records);
});

app.post("/api/notifications/:id/read", requireAuth as any, async (req, res) => {
  const authUser = (req as express.Request & { authUser?: any }).authUser;
  if (mongoEnabled) {
    const notification = await NotificationModel.findOne({ id: req.params.id, recipientId: authUser.id }).lean();
    if (!notification) return res.status(404).json({ error: "الإشعار غير موجود." });
    if (authUser.role === UserRole.DOCTOR && !isDoctorApproved(authUser) && notification.type !== "verification") {
      return res.status(403).json({ error: "لا يمكنك الوصول إلى إشعارات المرضى قبل اعتماد حسابك." });
    }
    const updated = await NotificationModel.findOneAndUpdate(
      { id: req.params.id, recipientId: authUser.id },
      { $set: { read: true } },
      { new: true }
    ).lean();
    if (!updated) return res.status(404).json({ error: "الإشعار غير موجود." });
    return res.json(updated);
  }
  const notification = notifications.find(n => n.id === req.params.id && n.recipientId === authUser.id);
  if (!notification) return res.status(404).json({ error: "الإشعار غير موجود." });
  if (authUser.role === UserRole.DOCTOR && !isDoctorApproved(authUser) && notification.type !== "verification") {
    return res.status(403).json({ error: "لا يمكنك الوصول إلى إشعارات المرضى قبل اعتماد حسابك." });
  }
  notification.read = true;
  persistJson(notificationsFile, notifications);
  res.json(notification);
});

// Get unread count
app.get("/api/notifications/unread-count", requireAuth as any, async (req, res) => {
  const authUser = (req as express.Request & { authUser?: any }).authUser;
  let count = 0;
  if (mongoEnabled) {
    count = await NotificationModel.countDocuments({ recipientId: authUser.id, read: false });
  } else {
    count = notifications.filter(n => n.recipientId === authUser.id && !n.read).length;
  }
  res.json({ unreadCount: count });
});

// Get notifications filtered by type
app.get("/api/notifications/by-type/:type", requireAuth as any, async (req, res) => {
  const authUser = (req as express.Request & { authUser?: any }).authUser;
  let records: any[];
  if (mongoEnabled) {
    records = await NotificationModel.find({ recipientId: authUser.id, type: req.params.type }).sort({ createdAt: -1 }).lean();
  } else {
    records = notifications.filter(n => n.recipientId === authUser.id && n.type === req.params.type);
  }
  res.json(records);
});

// Mark all as read
app.post("/api/notifications/mark-all-read", requireAuth as any, async (req, res) => {
  const authUser = (req as express.Request & { authUser?: any }).authUser;
  if (mongoEnabled) {
    await NotificationModel.updateMany({ recipientId: authUser.id, read: false }, { $set: { read: true } });
  } else {
    notifications.filter(n => n.recipientId === authUser.id && !n.read).forEach(n => n.read = true);
    try {
      persistJson(notificationsFile, notifications);
    } catch (error) {
      // ignore persist errors, in-memory state still updated
    }
  }
  res.json({ success: true });
});

// ==========================================
// Dashboard Analytics Endpoint
// ==========================================

app.get("/api/dashboard/stats", requireAuth as any, requireRoles(UserRole.DOCTOR, UserRole.ADMIN) as any, requireApprovedDoctor as any, async (req, res) => {
  const authUser = (req as express.Request & { authUser?: any }).authUser;
  let sourceScans = scans;
  let sourceUsers = users;
  if (mongoEnabled) {
    sourceScans = await MedicalScanModel.find().lean() as any;
    sourceUsers = await UserModel.find().lean() as any;
  }
  if (authUser.role === UserRole.DOCTOR) {
    sourceScans = sourceScans.filter((scan: any) => isScanAccessibleToDoctor(authUser, scan));
  }
  if (IS_PRODUCTION) {
    sourceUsers = sourceUsers.filter(user => !DEMO_USER_IDS.has(user.id));
  }
  const patientsForUser = authUser.role === UserRole.DOCTOR
    ? await findAssignedPatients(authUser)
    : sourceUsers.filter(u => u.role === UserRole.PATIENT);
  const patientIds = new Set(patientsForUser.map(patient => patient.id));
  if (authUser.role === UserRole.DOCTOR) {
    sourceScans = sourceScans.filter(scan => patientIds.has(scan.patientId));
  }
  const totalPatients = patientsForUser.length;
  const totalScans = sourceScans.length;
  const criticalCases = sourceScans.filter(s => s.result?.severity === Severity.CRITICAL).length;
  const completedReports = sourceScans.filter(s => s.status === ScanStatus.COMPLETED).length;

  const weekdayNames = ["الأحد", "الإثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"];
  const today = new Date();
  today.setUTCHours(0, 0, 0, 0);
  const weeklyScans = Array.from({ length: 7 }, (_, index) => {
    const start = new Date(today);
    start.setUTCDate(today.getUTCDate() - 6 + index);
    const end = new Date(start);
    end.setUTCDate(start.getUTCDate() + 1);
    return {
      name: weekdayNames[start.getUTCDay()],
      count: sourceScans.filter(scan => {
        const uploadedAt = new Date(scan.uploadedAt);
        return !Number.isNaN(uploadedAt.getTime()) && uploadedAt >= start && uploadedAt < end;
      }).length
    };
  });

  const scansByType = [
    { name: "أشعة X-Ray", value: sourceScans.filter(s => s.scanType === ScanType.XRAY).length },
    { name: "أشعة رنين MRI", value: sourceScans.filter(s => s.scanType === ScanType.MRI).length },
    { name: "أشعة مقطعية CT", value: sourceScans.filter(s => s.scanType === ScanType.CT).length }
  ];

  const severityDistribution = [
    { name: "سليم (Normal)", value: sourceScans.filter(s => s.result?.severity === Severity.NORMAL).length },
    { name: "خفيف (Mild)", value: sourceScans.filter(s => s.result?.severity === Severity.MILD).length },
    { name: "متوسط (Moderate)", value: sourceScans.filter(s => s.result?.severity === Severity.MODERATE).length },
    { name: "حرِج (Critical)", value: sourceScans.filter(s => s.result?.severity === Severity.CRITICAL).length }
  ];

  const stats: DashboardStats = {
    totalPatients,
    totalScans,
    criticalCases,
    completedReports,
    weeklyScans,
    scansByType,
    severityDistribution
  };

  res.json(stats);
});

// ==========================================
// Patient and Scan Management
// ==========================================

app.get("/api/patients", requireAuth as any, requireRoles(UserRole.DOCTOR, UserRole.ADMIN) as any, requireApprovedDoctor as any, async (req, res) => {
  const authUser = (req as express.Request & { authUser?: any }).authUser;
  const patientUsers = await findAssignedPatients(authUser);
  if (!await auditChangeOrRespond(req, res, authUser, "patient.list.read", "patient", "assigned")) return;
  res.json(patientUsers.map(publicUser));
});

app.patch("/api/patients/:id", requireAuth as any, async (req, res) => {
  const { id } = req.params;
  const { name, age, gender, phone, avatarUrl } = req.body || {};
  const authUser = (req as express.Request & { authUser?: any }).authUser;
  if (authUser.role !== UserRole.ADMIN &&
      !(authUser.role === UserRole.PATIENT && authUser.id === id) &&
      !(authUser.role === UserRole.DOCTOR && await hasPatientAccess(authUser, id))) {
    return res.status(403).json({ error: "لا يمكنك تعديل بيانات هذا المريض." });
  }

  if (mongoEnabled) {
    const updates: Record<string, unknown> = {};
    if (name !== undefined) updates.name = name;
    if (age !== undefined) updates.age = Number(age);
    if (gender !== undefined) updates.gender = gender;
    if (phone !== undefined) updates.phone = phone;
    if (avatarUrl !== undefined) updates.avatarUrl = avatarUrl;
    const updated = await UserModel.findOneAndUpdate(
      { id, role: UserRole.PATIENT },
      { $set: updates },
      { new: true }
    ).lean();
    if (!updated) return res.status(404).json({ error: "المريض غير موجود" });
    const scanUpdates: Record<string, unknown> = {};
    if (name !== undefined) scanUpdates.patientName = name;
    if (age !== undefined) scanUpdates.patientAge = Number(age);
    if (gender !== undefined) scanUpdates.patientGender = gender;
    if (Object.keys(scanUpdates).length) {
      await MedicalScanModel.updateMany({ patientId: id }, { $set: scanUpdates });
    }
    if (!await auditChangeOrRespond(req, res, authUser, "patient.update", "patient", id)) return;
    return res.json(publicUser(updated));
  }
  const user = users.find(u => u.id === id && u.role === UserRole.PATIENT);
  if (!user) return res.status(404).json({ error: "المريض غير موجود" });
  if (name !== undefined) user.name = name;
  if (age !== undefined) user.age = Number(age) || user.age;
  if (gender !== undefined) user.gender = gender;
  if (phone !== undefined) user.phone = phone;
  if (avatarUrl !== undefined) user.avatarUrl = avatarUrl;
  for (const scan of scans.filter(item => item.patientId === id)) {
    if (name !== undefined) scan.patientName = name;
    if (age !== undefined) scan.patientAge = Number(age) || scan.patientAge;
    if (gender !== undefined) scan.patientGender = gender;
  }
  persistJson(usersFile, users);
  persistJson(scansFile, scans);
  if (!await auditChangeOrRespond(req, res, authUser, "patient.update", "patient", id)) return;
  res.json(publicUser(user));
});

app.patch("/api/patients/:id/assignments", requireAuth as any, requireRoles(UserRole.ADMIN) as any, async (req, res) => {
  const authUser = (req as express.Request & { authUser?: any }).authUser;
  const assignedDoctorIds = req.body?.assignedDoctorIds;
  if (!Array.isArray(assignedDoctorIds) || assignedDoctorIds.some((id: unknown) => typeof id !== "string" || !id.trim())) {
    return res.status(400).json({ error: "قائمة معرفات الأطباء المعينين غير صالحة." });
  }
  const uniqueDoctorIds = [...new Set(assignedDoctorIds.map((id: string) => id.trim()))];
  const doctors = mongoEnabled
    ? await UserModel.find({ id: { $in: uniqueDoctorIds }, role: UserRole.DOCTOR }).select("id").lean()
    : users.filter(user => user.role === UserRole.DOCTOR && uniqueDoctorIds.includes(user.id));
  if (doctors.length !== uniqueDoctorIds.length) {
    return res.status(400).json({ error: "تتضمن القائمة طبيباً غير موجود أو غير صالح." });
  }
  if (mongoEnabled) {
    const updated = await UserModel.findOneAndUpdate(
      { id: req.params.id, role: UserRole.PATIENT },
      { $set: { assignedDoctorIds: uniqueDoctorIds } },
      { new: true }
    ).lean();
    if (!updated) return res.status(404).json({ error: "المريض غير موجود." });
    if (!await auditChangeOrRespond(req, res, authUser, "patient.assignments.update", "patient", updated.id)) return;
    return res.json({ id: updated.id, assignedDoctorIds: updated.assignedDoctorIds || [] });
  }
  const patient = users.find(user => user.id === req.params.id && user.role === UserRole.PATIENT) as any;
  if (!patient) return res.status(404).json({ error: "المريض غير موجود." });
  patient.assignedDoctorIds = uniqueDoctorIds;
  persistJson(usersFile, users);
  if (!await auditChangeOrRespond(req, res, authUser, "patient.assignments.update", "patient", patient.id)) return;
  res.json({ id: patient.id, assignedDoctorIds: patient.assignedDoctorIds });
});

async function scansWithDiagnosisReviews(scanRecords: any[]) {
  if (scanRecords.length === 0) return [];
  const scanIds = scanRecords.map(scan => scan.id);
  const reviews: DiagnosisReview[] = mongoEnabled
    ? await DiagnosisReviewModel.find({ scanId: { $in: scanIds } }).sort({ reviewedAt: -1 }).lean() as any
    : diagnosisReviews.filter(review => scanIds.includes(review.scanId));
  return scanRecords.map(scan => attachDiagnosisReviews(scan, reviews));
}

async function nextDiagnosisReviewTimestamp(scanId: string): Promise<string> {
  const previous = mongoEnabled
    ? await DiagnosisReviewModel.findOne({ scanId }).sort({ reviewedAt: -1 }).select("reviewedAt").lean()
    : diagnosisReviews
      .filter(review => review.scanId === scanId)
      .sort((a, b) => b.reviewedAt.localeCompare(a.reviewedAt))[0];
  const previousTime = previous?.reviewedAt ? new Date(previous.reviewedAt).getTime() : 0;
  return new Date(Math.max(Date.now(), previousTime + 1)).toISOString();
}

app.get("/api/scans", requireAuth as any, async (req, res) => {
  const requestedPatientId = typeof req.query.patientId === "string" ? req.query.patientId : undefined;
  const authUser = (req as express.Request & { authUser?: any }).authUser;
  if (authUser.role === UserRole.DOCTOR && !isDoctorApproved(authUser)) {
    return res.status(403).json({ error: "حسابك الطبي قيد المراجعة ولا يملك صلاحية عرض الفحوصات." });
  }
  if (authUser.role === UserRole.PATIENT && requestedPatientId && requestedPatientId !== authUser.id) {
    return res.status(403).json({ error: "لا يمكنك عرض فحوصات مريض آخر." });
  }
  let allowedPatientIds: Set<string> | null = null;
  if (authUser.role === UserRole.DOCTOR) {
    allowedPatientIds = new Set((await findAssignedPatients(authUser)).map(patient => patient.id));
    if (requestedPatientId && !allowedPatientIds.has(requestedPatientId)) {
      return res.status(403).json({ error: "لا تملك صلاحية الوصول إلى سجلات هذا المريض." });
    }
  }
  const effectivePatientId = authUser.role === UserRole.PATIENT ? authUser.id : requestedPatientId;
  let sourceScans: any[];
  if (mongoEnabled) {
    const query: Record<string, unknown> = {};
    if (effectivePatientId) query.patientId = effectivePatientId;
    else if (allowedPatientIds) query.patientId = { $in: [...allowedPatientIds] };
    sourceScans = await MedicalScanModel.find(query).lean() as any[];
  } else {
    sourceScans = scans.filter(scan =>
      (!effectivePatientId || scan.patientId === effectivePatientId) &&
      (!allowedPatientIds || allowedPatientIds.has(scan.patientId))
    );
  }
  const specialtyFiltered = authUser.role === UserRole.DOCTOR
    ? sourceScans.filter(scan => isScanAccessibleToDoctor(authUser, scan))
    : sourceScans;
  const sorted = [...specialtyFiltered].sort((a, b) => new Date(b.uploadedAt).getTime() - new Date(a.uploadedAt).getTime());
  if (!await auditChangeOrRespond(req, res, authUser, "scan.list.read", "examination", effectivePatientId || "accessible")) return;
  res.json(await scansWithDiagnosisReviews(sorted));
});

app.delete("/api/scans/:id", requireAuth as any, requireRoles(UserRole.DOCTOR, UserRole.ADMIN) as any, requireApprovedDoctor as any, async (req, res) => {
  const { id } = req.params;
  const authUser = (req as express.Request & { authUser?: any }).authUser;
  const scan = mongoEnabled
    ? await MedicalScanModel.findOne({ id }).lean() as any
    : scans.find(item => item.id === id);
  if (!scan) return res.status(404).json({ error: "الفحص غير موجود" });
  if (!await hasPatientAccess(authUser, scan.patientId)) {
    return res.status(403).json({ error: "لا تملك صلاحية الوصول إلى هذا الفحص." });
  }
  if (!isScanAccessibleToDoctor(authUser, scan)) {
    return res.status(403).json({ error: "هذا الفحص خارج تخصصك المعتمد." });
  }
  if (mongoEnabled) {
    const deleted = await MedicalScanModel.findOneAndDelete({ id });
    if (!deleted) return res.status(404).json({ error: "الفحص غير موجود" });
    if (!await auditChangeOrRespond(req, res, authUser, "scan.delete", "examination", id)) return;
    return res.json({ success: true, message: "تم حذف الفحص بنجاح" });
  }
  const index = scans.findIndex(s => s.id === id);
  if (index !== -1) {
    scans.splice(index, 1);
    persistJson(scansFile, scans);
    if (!await auditChangeOrRespond(req, res, authUser, "scan.delete", "examination", id)) return;
    return res.json({ success: true, message: "تم حذف الفحص بنجاح" });
  }
  res.status(404).json({ error: "الفحص غير موجود" });
});

app.put("/api/scans/:id/diagnosis", requireAuth as any, requireRoles(UserRole.DOCTOR) as any, requireApprovedDoctor as any, async (req, res) => {
  const { id } = req.params;
  const authUser = (req as express.Request & { authUser?: any }).authUser;
  const existingScan = mongoEnabled
    ? await MedicalScanModel.findOne({ id }).lean() as any
    : scans.find(item => item.id === id);
  if (!existingScan) return res.status(404).json({ error: "الفحص غير موجود" });
  if (!await hasPatientAccess(authUser, existingScan.patientId)) {
    return res.status(403).json({ error: "لا تملك صلاحية مراجعة هذا الفحص." });
  }
  if (!isScanAccessibleToDoctor(authUser, existingScan)) {
    return res.status(403).json({ error: "هذا الفحص خارج تخصصك المعتمد." });
  }
  const {
    diagnosis,
    confidence,
    normalConfidence,
    reportArabic,
    findings,
    recommendedSpecialty,
    severity,
    recommendations,
    approvalStatus
  } = req.body || {};
  const reviewStatus = approvalStatus === undefined ? "approved" : approvalStatus;
  const confidenceValue = Number(confidence);
  const normalConfidenceValue = Number(normalConfidence);
  if (
    typeof diagnosis !== "string" || !diagnosis.trim() ||
    typeof reportArabic !== "string" ||
    !Number.isFinite(confidenceValue) || confidenceValue < 0 || confidenceValue > 100 ||
    !Number.isFinite(normalConfidenceValue) || normalConfidenceValue < 0 || normalConfidenceValue > 100 ||
    confidenceValue + normalConfidenceValue > 100 ||
    !Array.isArray(findings) ||
    !Array.isArray(recommendations) ||
    typeof recommendedSpecialty !== "string" ||
    !Object.values(Severity).includes(severity as Severity) ||
    (reviewStatus !== "approved" && reviewStatus !== "rejected")
  ) {
    return res.status(400).json({ error: "بيانات مراجعة التشخيص غير صالحة." });
  }
  const result: DiagnosticResult = {
    diagnosis: diagnosis.trim(),
    confidence: confidenceValue,
    normalConfidence: normalConfidenceValue,
    reportArabic,
    findings,
    recommendedSpecialty,
    severity: severity as Severity,
    recommendations
  };
  const review: DiagnosisReview = {
    id: `review-${Date.now()}-${crypto.randomBytes(4).toString("hex")}`,
    scanId: existingScan.id,
    patientId: existingScan.patientId,
    reviewerId: authUser.id,
    reviewerName: authUser.name,
    status: reviewStatus,
    result,
    reviewedAt: await nextDiagnosisReviewTimestamp(existingScan.id)
  };

  try {
    if (mongoEnabled) {
      await DiagnosisReviewModel.create(review);
    } else {
      diagnosisReviews.push(review);
      persistJson(diagnosisReviewsFile, diagnosisReviews);
    }

    // Determine physician's specialty for notification details
    const physicianSpecialty = authUser.specialty || authUser.specialtyLabel || "";
    
    // Build detailed message with physician review information
    let detailedMessage = `${authUser.name} ${reviewStatus === "approved" ? "اعتمد التقرير الطبي" : "رفض التقرير الأولي"} للتشخيص: ${result.diagnosis}.`;
    
    // Add observations and notes if available
    if (result.medicalObservations) {
      detailedMessage += ` ملاحظات الطبيب: ${result.medicalObservations}.`;
    }
    if (result.doctorNotes) {
      detailedMessage += ` ملاحظات إضافية: ${result.doctorNotes}.`;
    }
    if (result.recommendations && result.recommendations.length > 0) {
      detailedMessage += ` التوصيات: ${result.recommendations.join(" | ")}.`;
    }
    if (result.additionalTests && result.additionalTests.length > 0) {
      detailedMessage += ` فحوصات إضافية مطلوبة: ${result.additionalTests.join(", ")}.`;
    }
    if (result.prescriptionReference) {
      detailedMessage += ` مرجع وصفة: ${result.prescriptionReference}.`;
    }
    
    // Create notification for the patient with full review details
    await createNotification(existingScan.patientId, {
      type: reviewStatus === "approved" ? "approval" : "rejection",
      title: reviewStatus === "approved" ? "تم اعتماد تقريرك الطبي" : "تم رفض التقرير الأولي",
      message: detailedMessage,
      patientId: existingScan.patientId,
      doctorId: authUser.id,
      scanId: existingScan.id,
      diagnosisReviewId: review.id,
      relatedEntity: "report",
      relatedId: existingScan.id,
      details: {
        doctorName: authUser.name,
        doctorSpecialty: physicianSpecialty,
        originalDiagnosis: result.diagnosis,
        physicianDecision: reviewStatus,
        medicalObservations: result.medicalObservations,
        doctorNotes: result.doctorNotes,
        recommendations: result.recommendations,
        additionalTests: result.additionalTests,
        prescriptionReference: result.prescriptionReference,
        reviewDate: reviewedAt
      }
    });
    if (!await auditChangeOrRespond(req, res, authUser, "diagnosis.review", "report", existingScan.id)) return;

    const history: DiagnosisReview[] = mongoEnabled
      ? await DiagnosisReviewModel.find({ scanId: existingScan.id }).sort({ reviewedAt: -1 }).lean() as any
      : diagnosisReviews.filter(item => item.scanId === existingScan.id);
    // Return saved review and updated examination review status
    // Do NOT create notifications in Stage 1 (per requirements)
    return res.json(attachDiagnosisReviews(existingScan, history));
  } catch (error) {
    console.error("Diagnosis review could not be saved:", error);
    return res.status(500).json({ error: "تعذر حفظ مراجعة التشخيص." });
  }
});

// ==========================================
// Scan Diagnosis via Gemini AI API
// ==========================================

function parseDataUrl(imageUrl: string): { mimeType: string; base64Data: string } | null {
  const match = imageUrl.match(/^data:(.+);base64,(.+)$/);
  if (!match) return null;
  return { mimeType: match[1], base64Data: match[2] };
}

async function loadImageForGemini(imageUrl: string): Promise<{ mimeType: string; base64Data: string }> {
  // Fix: SSRF protection - only allow data: URLs (files uploaded by user)
  // Reject any external URLs that could access internal services
  if (!imageUrl.startsWith("data:")) {
    throw new Error("تحليل الصور مدعوم فقط للملفات المرفوعة (data URLs). لا يُسمح بعناوين URL الخارجية لمنع هجمات SSRF.");
  }
  const parsed = parseDataUrl(imageUrl);
  if (!parsed) throw new Error("صيغة الملف المرفوع غير صالحة.");
  return parsed;
}

function normalizeApiScanType(value: string | undefined): string {
  const normalized = (value || "").trim().toUpperCase();
  // Fix: Handle "CT SCAN" -> "CT" (client sends "CT Scan", normalizes to "CT SCAN")
  if (normalized === "CT SCAN" || normalized === "CT-SCAN" || normalized === "CT") return "CT";
  if (normalized === "X-RAY" || normalized === "XRAY") return "XRAY";
  if (normalized === "MRI") return "MRI";
  if (normalized === "LAB-ANALYSIS" || normalized === "LAB_ANALYSIS") return "LAB_ANALYSIS";
  return normalized || "UNKNOWN";
}

function mapDetectedTypeToScanType(value: string, fallback: ScanType): ScanType {
  const normalized = normalizeApiScanType(value);
  if (normalized === "XRAY") return ScanType.XRAY;
  if (normalized === "MRI") return ScanType.MRI;
  if (normalized === "CT") return ScanType.CT;
  return fallback;
}

app.post("/api/scans/raw", requireAuth as any, async (req, res) => {
  const { patientId, scanType, imageUrl, specialty } = req.body || {};
  const authUser = (req as express.Request & { authUser?: any }).authUser;
  if (authUser.role === UserRole.DOCTOR && !isDoctorApproved(authUser)) {
    return res.status(403).json({ error: "حسابك الطبي قيد الاعتماد ولا يملك صلاحية إنشاء الفحوصات." });
  }

  if (!patientId || !scanType || !imageUrl) {
    return res.status(400).json({ error: "معلومات الملف ناقصة، يرجى اختيار ملف وتحديد نوعه." });
  }
  if (typeof specialty !== "string" || !(SPECIALTY_KEYS as readonly string[]).includes(specialty)) {
    return res.status(400).json({ error: "يجب اختيار تخصص صحيح للملف." });
  }

  if ((authUser.role !== UserRole.PATIENT && authUser.role !== UserRole.DOCTOR) ||
      !await hasPatientAccess(authUser, patientId)) {
    return res.status(403).json({ error: "لا تملك صلاحية حفظ ملف لهذا المريض." });
  }

  const patient = await findUserById(patientId);
  if (!patient || patient.role !== UserRole.PATIENT) {
    return res.status(404).json({ error: "المريض غير موجود." });
  }

  const newScan: MedicalScan = {
    id: `scan-${Date.now()}`,
    patientId: patient.id,
    patientName: patient.name,
    patientAge: patient.age,
    patientGender: patient.gender,
    doctorName: authUser.role === UserRole.DOCTOR ? authUser.name : undefined,
    scanType: scanType as ScanType,
    specialty,
};

// Notify the assigned doctor about the new scan
try {
  const assignedDoctorIds: string[] = patient.assignedDoctorIds || [];
  const recipientDoctorId = assignedDoctorIds[0]; // Notify first assigned doctor
  if (recipientDoctorId) {
    await createNotification(recipientDoctorId, {
      type: "upload",
      title: "تم إنشاء فحص جديد",
      message: `تم حفظ تقييم Gemini الأولي بانتظار مراجعة الطبيب، ولم يُعتمد كتقرير طبي بعد.`,
      patientId: patient.id,
      doctorId: authUser.id,
      scanId: newScan.id,
      relatedEntity: "examination",
      relatedId: newScan.id,
      details: {
        scanType: newScan.scanType,
        patientName: patient.name
      }
    });
  }
} catch (error) {
  console.error("Failed to create scan notification:", error);
}

// Set scan kind, status, and approval status based on scan type
newScan.kind = scanType === ScanType.XRAY || scanType === ScanType.MRI || scanType === ScanType.CT ? "xray" : "lab";
newScan.approvalStatus = "pending";

  if (mongoEnabled) {
    await MedicalScanModel.create(newScan);
  } else {
    scans.unshift(newScan);
    persistJson(scansFile, scans);
  }
  await createAuditLog(req, authUser, "scan.manual_upload", "examination", newScan.id);
  res.status(201).json(newScan);
});

app.post("/api/diagnose", requireAuth as any, async (req, res) => {
  const { patientId, scanType, imageUrl, specialty } = req.body || {};
  const authUser = (req as express.Request & { authUser?: any }).authUser;
  if (authUser.role === UserRole.DOCTOR && !isDoctorApproved(authUser)) {
    return res.status(403).json({ error: "حسابك الطبي قيد الاعتماد ولا يملك صلاحية إنشاء التشخيصات." });
  }

  if (!patientId || !scanType || !imageUrl) {
    return res.status(400).json({ error: "معلومات الفحص ناقصة، يرجى تزويد معرف المريض، ونوع الأشعة والملف المرفوع." });
  }
  if (typeof specialty !== "string" || !(SPECIALTY_KEYS as readonly string[]).includes(specialty)) {
    return res.status(400).json({ error: "يجب اختيار تخصص صحيح للأشعة أو التحليل." });
  }

  if ((authUser.role !== UserRole.PATIENT && authUser.role !== UserRole.DOCTOR) ||
      !await hasPatientAccess(authUser, patientId)) {
    return res.status(403).json({ error: "لا تملك صلاحية إنشاء فحص لهذا المريض." });
  }

  const patient = await findUserById(patientId);
  if (!patient || patient.role !== UserRole.PATIENT) {
    return res.status(404).json({ error: "المريض غير موجود." });
  }

  const declaredType = scanType as ScanType;
  const declaredTypeKey = normalizeApiScanType(String(scanType));
  if (!ai) {
    return res.status(503).json({
      error: "خدمة التحليل الطبي غير متاحة حالياً. لا يتم إنشاء تشخيص عند غياب Gemini."
    });
  }

  let analysisGenerated = false;
  try {
    const scanId = `scan-${Date.now()}`;
    let imagePayload: { mimeType: string; base64Data: string };
    try {
      imagePayload = await loadImageForGemini(imageUrl);
    } catch (imageError: any) {
      console.error("Image loading failed:", imageError);
      return res.status(400).json({ error: imageError.message || "تعذر تحميل الصورة المطلوب تحليلها." });
    }

    const promptText = `أنت نظام ذكاء اصطناعي لإنتاج تقييم طبي أولي للصورة المرفقة، وليس طبيباً ولا تصدر تشخيصاً نهائياً.

الصورة المرفقة قد تكون واحدة من: أشعة سينية (X-Ray)، أشعة مقطعية (CT)، رنين مغناطيسي (MRI)، أو صورة تحليل مخبري/دم (Lab Analysis). قد تكون أيضاً غير طبية إطلاقاً.

نفّذ الخطوات التالية بالترتيب:
1. انظر إلى الصورة فعلياً وحدد نوعها الحقيقي في الحقل "detectedType". لا تفترض أن النوع المُرسل من الواجهة صحيح.
2. إن كانت الصورة غير طبية أو غير واضحة بما يكفي للتحليل، أعد "detectedType" بقيمة "UNKNOWN". لا تخمّن تشخيصاً أو درجة ثقة.
3. ابنِ التشخيص والنتائج فقط على المحتوى الظاهر فعلياً في الصورة.
4. لا تضع حقولاً افتراضية أو تخمينية إذا لم تستطع استنتاجها من الصورة؛ أعد JSON غير مكتمل بدلاً من اختلاقها.
5. أرجع إجابتك بصيغة JSON صِرفة فقط، بالمفاتيح التالية بالضبط. قيمتا confidence وnormalConfidence يجب أن تكونا تقديرين صريحين من النموذج بين 0 و100 ومجموعهما لا يتجاوز 100. هما تقديران غير معايرين ولا يمثلان دقة سريرية مثبتة.

{
  "detectedType": "XRAY" | "CT" | "MRI" | "LAB_ANALYSIS" | "UNKNOWN",
  "diagnosis": "تقييم أولي موجز بالعربية",
  "confidence": number,
  "normalConfidence": number,
  "severity": "NORMAL" | "MILD" | "MODERATE" | "CRITICAL",
  "findings": ["ملاحظة 1", "ملاحظة 2"],
  "recommendations": ["توصية 1", "توصية 2"],
  "recommendedSpecialty": "التخصص الطبي المناسب بالعربية",
  "reportArabic": "فقرة سريرية كاملة تشرح التشخيص والأسباب"
}

بيانات المريض (للسياق فقط): الاسم: ${patient.name || "غير محدد"} — العمر: ${patient.age || "غير محدد"} — الجنس: ${patient.gender || "غير محدد"}
النوع المُرسل من الواجهة: ${declaredTypeKey || "غير محدد"}`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: [{
        role: "user",
        parts: [{ text: promptText }, { inlineData: { mimeType: imagePayload.mimeType, data: imagePayload.base64Data } }]
      }],
      config: { responseMimeType: "application/json" }
    });
    const responseMetadata = response as any;
    const candidate = responseMetadata?.candidates?.[0];
    const rawResponseText = response.text?.trim();
    if (!rawResponseText) {
      console.error("Gemini returned no text.", {
        finishReason: candidate?.finishReason,
        promptFeedback: responseMetadata?.promptFeedback
      });
    }
    if (!rawResponseText) {
      return res.status(502).json({ error: "لم يُرجع Gemini تقييماً صالحاً. لم يتم حفظ نتيجة تشخيص." });
    }
    let analysis: ReturnType<typeof parseGeminiAnalysis>;
    try {
      analysis = parseGeminiAnalysis(rawResponseText);
    } catch (parseError) {
      console.error("Gemini response validation failed:", {
        error: parseError instanceof Error ? parseError.message : String(parseError),
        finishReason: candidate?.finishReason,
        promptFeedback: responseMetadata?.promptFeedback,
        rawText: rawResponseText.slice(0, 4000)
      });
      return res.status(502).json({ error: "تعذر التحقق من استجابة Gemini. لم يتم حفظ نتيجة تشخيص." });
    }
    const { result } = analysis;
    const detectedType = analysis.detectedType;
    let typeMismatchWarning: string | undefined;

    const effectiveDetectedType = normalizeApiScanType(detectedType);
    if (effectiveDetectedType === "UNKNOWN") {
      return res.status(422).json({ error: "لم يتمكن Gemini من تحديد فحص طبي واضح. لم يتم حفظ تشخيص." });
    }
    analysisGenerated = true;
    const typeMismatch = effectiveDetectedType && effectiveDetectedType !== "UNKNOWN" && effectiveDetectedType !== declaredTypeKey;
    if (typeMismatch) {
      typeMismatchWarning = `تم اختيار "${declaredTypeKey}" من الواجهة، لكن النظام حدد أن الملف الفعلي هو "${effectiveDetectedType}" واعتمد عليه في التشخيص.`;
    }

    const effectiveScanType = effectiveDetectedType && effectiveDetectedType !== "UNKNOWN"
      ? mapDetectedTypeToScanType(effectiveDetectedType, declaredType)
      : declaredType;

    const newScan: MedicalScan = {
      id: scanId,
      patientId: patient.id,
      patientName: patient.name,
      patientAge: patient.age,
      patientGender: patient.gender,
      doctorName: authUser.role === UserRole.DOCTOR ? authUser.name : undefined,
      scanType: effectiveScanType,
      specialty,
      kind: effectiveDetectedType === "LAB_ANALYSIS" ? "lab" : "xray",
      uploadedAt: new Date().toISOString(),
      imageUrl,
      status: ScanStatus.COMPLETED,
      result: result
    };

    (newScan as any).typeMismatchWarning = typeMismatchWarning;
    (newScan as any).diagnosisSource = "gemini";
    (newScan as any).approvalStatus = "pending";

    if (mongoEnabled) {
      await MedicalScanModel.create(newScan);
    } else {
      scans.unshift(newScan);
      persistJson(scansFile, scans);
    }
    await createAuditLog(req, authUser, "scan.upload", "examination", newScan.id);
    await createNotification(patient.id, {
      type: "upload",
      title: "تم إنشاء فحص جديد",
      message: "تم حفظ تقييم Gemini الأولي بانتظار مراجعة الطبيب، ولم يُعتمد كتقرير طبي بعد.",
      relatedEntity: "examination",
      relatedId: newScan.id,
      eventKey: `${newScan.id}:patient`
    });
    const matchingDoctors = mongoEnabled
      ? await UserModel.find({ role: UserRole.DOCTOR }).lean()
      : users.filter(u => u.role === UserRole.DOCTOR);
    for (const doctor of matchingDoctors as any[]) {
      const doctorSpecialty = String(doctor.specialty || "");
      if (
        isDoctorApproved(doctor) &&
        (patient.assignedDoctorIds || []).includes(doctor.id) &&
        doctorSpecialty &&
        String(result.recommendedSpecialty || "").includes(doctorSpecialty)
      ) {
        await createNotification(doctor.id, {
          type: "assignment",
          title: "فحص جديد بانتظار المراجعة",
          message: `تم رفع فحص للمريض ${patient.name} ويحتاج إلى مراجعة طبية.`,
          relatedEntity: "examination",
          relatedId: newScan.id,
          eventKey: `${newScan.id}:doctor:${doctor.id}`
        });
      }
    }
    res.status(201).json(newScan);
  } catch (err: any) {
    console.error("Gemini analysis request failed:", err?.status || err?.statusCode || "", err?.message || err);
    if (analysisGenerated) {
      return res.status(500).json({
        error: "أنتج Gemini تقييماً أولياً لكن تعذر إكمال حفظه أو تسجيل تدقيقه أو إشعاراته. تحقق من سجل الفحوص قبل إعادة المحاولة."
      });
    }
    return res.status(503).json({ error: "تعذر الوصول إلى خدمة Gemini. لم يتم حفظ نتيجة تشخيص؛ حاول لاحقاً." });
  }
});

// ==========================================
// Medical Interactive Chatbot Endpoint
// ==========================================

app.post("/api/chat", requireAuth as any, async (req, res) => {
  const { messages, activeScanResult } = req.body;
  const authUser = (req as express.Request & { authUser?: any }).authUser;
  if (authUser.role === UserRole.DOCTOR && !isDoctorApproved(authUser)) {
    return res.status(403).json({ error: "حسابك الطبي قيد الاعتماد ولا يملك صلاحية استخدام الدردشة الطبية." });
  }

  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: "تاريخ الرسائل مفقود أو غير منسق بشكل صحيح." });
  }
  if (!ai) {
    return res.status(503).json({ error: "مساعد Gemini غير متاح حالياً." });
  }

  try {
    let contextInstruction = `أنت مساعد معلومات صحية يعمل بالذكاء الاصطناعي، ولست طبيباً ولا تعتمد التشخيصات.
أنت تتحدث مع مريضك باللغة العربية السهلة المباشرة والمريحة والدافئة جداً والمليئة بالتعاطف الصادق.
أجب عن الأسئلة العامة واشرح المعلومات بحذر، ولا تدّع أن أي تقييم أولي تشخيص معتمد.`;

    if (activeScanResult) {
      contextInstruction += `
المريض يعرض عليك حالياً تقييماً أولياً مولداً بالذكاء الاصطناعي وغير معتمد من طبيب:
- التشخيص: ${activeScanResult.diagnosis}
- نسبة الثقة: ${activeScanResult.confidence}%
- مستوى الخطورة: ${activeScanResult.severity}
- التخصص الموصى به: ${activeScanResult.recommendedSpecialty}
- التقرير: ${activeScanResult.reportArabic}
- الملاحظات: ${activeScanResult.findings?.join(" | ")}
- التوصيات: ${activeScanResult.recommendations?.join(" | ")}`;
    } else {
      contextInstruction += `
لا يوجد أي فحص طبي محدد معروض عليك حالياً. أجب عن أسئلة المريض الطبية العامة بمهنية واحترافية وبشكل مبسط.`;
    }

    const historySlice = messages.slice(-10);
    const contentsPayload = historySlice.map((m: any) => ({
      role: m.sender === "user" ? "user" : "model",
      parts: [{ text: m.text }]
    }));

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: contentsPayload,
      config: { systemInstruction: contextInstruction }
    });

    const botReply = response.text?.trim();
    if (!botReply) return res.status(502).json({ error: "لم يُرجع Gemini إجابة صالحة." });
    res.json({ text: botReply });
  } catch (chatErr: any) {
    console.error("Gemini chat request failed:", chatErr?.status || chatErr?.statusCode || "", chatErr?.message || chatErr);
    res.status(503).json({ error: "تعذر الوصول إلى Gemini حالياً. حاول مرة أخرى لاحقاً." });
  }
});

// Patient records (medical history, scans, diagnoses) - Stage 4
registerPatientRecordRoutes(app, {
  requireAuth,
  hasPatientAccess,
  isScanAccessibleToDoctor,
  findPatientById,
  listScansForPatient: async (patientId) =>
    mongoEnabled
      ? await MedicalScanModel.find({ patientId }).lean() as any
      : scans.filter(scan => scan.patientId === patientId),
  listReviewsForScan: async (scanId) =>
    mongoEnabled
      ? await DiagnosisReviewModel.find({ scanId }).sort({ reviewedAt: -1 }).lean() as any
      : diagnosisReviews
          .filter(item => item.scanId === scanId)
          .sort((a, b) => String(b.reviewedAt).localeCompare(String(a.reviewedAt))),
  getMedicalHistory: (patient) => Array.isArray(patient?.medicalHistory) ? patient.medicalHistory : [],
});

// ==========================================
// Voice Consultation Endpoints
// ==========================================

app.post("/api/calls", requireAuth as any, async (req, res) => {
  const { patientId, doctorId, audioData } = req.body;
  const authUser = (req as express.Request & { authUser?: any }).authUser;
  if (authUser.role === UserRole.DOCTOR && !isDoctorApproved(authUser)) {
    return res.status(403).json({ error: "حسابك الطبي قيد الاعتماد ولا يملك صلاحية إجراء المحادثات." });
  }

  if (!patientId || !doctorId || !audioData) {
    return res.status(400).json({ error: "بيانات المكالمة غير مكتملة." });
  }
  const patient = await findPatientById(patientId);
  if (!patient) return res.status(404).json({ error: "المريض غير موجود." });
  const canCreateCall = authUser.role === UserRole.PATIENT
    ? canAccessPatient(authUser, patient) && (patient.assignedDoctorIds || []).includes(doctorId)
    : authUser.role === UserRole.DOCTOR &&
      doctorId === authUser.id &&
      canAccessPatient(authUser, patient);
  if (!canCreateCall) {
    return res.status(403).json({ error: "لا تملك صلاحية إنشاء هذه المكالمة." });
  }

  if (!ai) {
    return res.status(503).json({ error: "خدمة معالجة التسجيل الصوتي عبر Gemini غير متاحة حالياً." });
  }

  const newCallId = `call-${Date.now()}`;
  let transcription: string;
  let summary: string;

  try {
    let base64Data = audioData;
    let mimeType = "audio/webm";

    if (audioData.startsWith("data:")) {
      const commaIndex = audioData.indexOf(",");
      if (commaIndex !== -1) {
        const prefix = audioData.substring(0, commaIndex);
        base64Data = audioData.substring(commaIndex + 1);
        const mimeMatch = prefix.match(/^data:([^;]+)/);
        if (mimeMatch) mimeType = mimeMatch[1];
      }
    }

    const promptText = `أنت مساعد تفريغ صوتي. لا تستنتج تشخيصاً طبياً ولا تضف معلومات غير مسموعة.
قم بالاستماع إلى المقطع الصوتي، ثم اكتب:
1. التفريغ النصي الكامل للمحادثة (Transcription) باللغة العربية.
2. ملخصاً موجزاً يقتصر على ما قيل فعلياً.

يجب أن تعيد النتيجة بنظام JSON بهذا الشكل الصارم:
{
  "transcription": "التفريغ النصي...",
  "summary": "الملخص الطبي..."
}`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: { parts: [{ inlineData: { mimeType, data: base64Data } }, { text: promptText }] },
      config: { responseMimeType: "application/json" }
    });
    if (!response.text?.trim()) {
      return res.status(502).json({ error: "لم يُرجع Gemini تفريغاً صالحاً." });
    }
    const parsed = JSON.parse(response.text.trim());
    if (
      typeof parsed.transcription !== "string" || !parsed.transcription.trim() ||
      typeof parsed.summary !== "string" || !parsed.summary.trim()
    ) {
      return res.status(502).json({ error: "استجابة Gemini الصوتية غير مكتملة." });
    }
    transcription = parsed.transcription.trim();
    summary = parsed.summary.trim();
  } catch (err) {
    console.error("Gemini audio request failed.");
    return res.status(503).json({ error: "تعذر الوصول إلى Gemini لمعالجة التسجيل. لم يتم حفظه." });
  }

  const callRecord: VoiceCallRecord = {
    id: newCallId,
    patientId,
    doctorId,
    date: new Date().toISOString(),
    audioUrl: audioData,
    transcription,
    summary
  };

  if (mongoEnabled) {
    await VoiceCallModel.create(callRecord);
  } else {
    voiceCalls.unshift(callRecord);
    persistJson(callsFile, voiceCalls);
  }
  if (!await auditChangeOrRespond(req, res, authUser, "call.create", "call", newCallId)) return;
  res.status(201).json(callRecord);
});

app.get("/api/calls/:patientId", requireAuth as any, async (req, res) => {
  const { patientId } = req.params;
  const authUser = (req as express.Request & { authUser?: any }).authUser;
  if (!await hasPatientAccess(authUser, patientId)) {
    return res.status(403).json({ error: "لا تملك صلاحية عرض مكالمات هذا المريض." });
  }
  const query: Record<string, unknown> = { patientId };
  if (authUser.role === UserRole.DOCTOR) query.doctorId = authUser.id;
  const patientCalls = mongoEnabled
    ? await VoiceCallModel.find(query).lean()
    : voiceCalls.filter(call =>
      call.patientId === patientId &&
      (authUser.role !== UserRole.DOCTOR || call.doctorId === authUser.id)
    );
  if (!await auditChangeOrRespond(req, res, authUser, "call.list.read", "call", patientId)) return;
  res.json(patientCalls);
});

app.get("/api/calls", requireAuth as any, requireRoles(UserRole.DOCTOR, UserRole.ADMIN) as any, async (req, res) => {
  const authUser = (req as express.Request & { authUser?: any }).authUser;
  if (authUser.role === UserRole.DOCTOR && !isDoctorApproved(authUser)) {
    return res.status(403).json({ error: "حسابك الطبي قيد الاعتماد ولا يملك صلاحية عرض المحادثات." });
  }
  if (authUser.role === UserRole.ADMIN) {
    if (!await auditChangeOrRespond(req, res, authUser, "call.list.read", "call", "all")) return;
    return res.json(mongoEnabled ? await VoiceCallModel.find().lean() : voiceCalls);
  }
  const assignedPatientIds = (await findAssignedPatients(authUser)).map(patient => patient.id);
  const query = { doctorId: authUser.id, patientId: { $in: assignedPatientIds } };
  const records = mongoEnabled
    ? await VoiceCallModel.find(query).lean()
    : voiceCalls.filter(call =>
      call.doctorId === authUser.id && assignedPatientIds.includes(call.patientId)
    );
  if (!await auditChangeOrRespond(req, res, authUser, "call.list.read", "call", "assigned")) return;
  res.json(records);
});

// NEW: allow the doctor to correct an AI transcription/summary before it's kept in the patient's record
app.put("/api/calls/:id", requireAuth as any, requireRoles(UserRole.DOCTOR, UserRole.ADMIN) as any, async (req, res) => {
  const { id } = req.params;
  const authUser = (req as express.Request & { authUser?: any }).authUser;
  if (authUser.role === UserRole.DOCTOR && !isDoctorApproved(authUser)) {
    return res.status(403).json({ error: "حسابك الطبي قيد الاعتماد ولا يملك صلاحية تعديل المحادثات." });
  }
  const { summary, transcription } = req.body || {};
  const existingCall = mongoEnabled
    ? await VoiceCallModel.findOne({ id }).lean() as any
    : voiceCalls.find(call => call.id === id);
  if (!existingCall) return res.status(404).json({ error: "التسجيل الصوتي غير موجود" });
  const patient = await findPatientById(existingCall.patientId);
  if (!patient || !canAccessCall(authUser, existingCall, patient)) {
    return res.status(403).json({ error: "لا تملك صلاحية تعديل هذا التسجيل الصوتي." });
  }
  if (mongoEnabled) {
    const call = await VoiceCallModel.findOneAndUpdate({ id }, { $set: { summary, transcription } }, { new: true }).lean();
    if (!call) return res.status(404).json({ error: "التسجيل الصوتي غير موجود" });
    if (!await auditChangeOrRespond(req, res, authUser, "call.update", "call", id)) return;
    return res.json(call);
  }
  const call = voiceCalls.find(c => c.id === id);
  if (!call) {
    return res.status(404).json({ error: "التسجيل الصوتي غير موجود" });
  }

  if (summary !== undefined) call.summary = summary;
  if (transcription !== undefined) call.transcription = transcription;
  persistJson(callsFile, voiceCalls);
  if (!await auditChangeOrRespond(req, res, authUser, "call.update", "call", id)) return;
  res.json(call);
});

// NEW: allow the doctor to permanently delete a voice call recording
app.delete("/api/calls/:id", requireAuth as any, requireRoles(UserRole.DOCTOR, UserRole.ADMIN) as any, async (req, res) => {
  const { id } = req.params;
  const authUser = (req as express.Request & { authUser?: any }).authUser;
  if (authUser.role === UserRole.DOCTOR && !isDoctorApproved(authUser)) {
    return res.status(403).json({ error: "حسابك الطبي قيد الاعتماد ولا يملك صلاحية حذف المحادثات." });
  }
  const existingCall = mongoEnabled
    ? await VoiceCallModel.findOne({ id }).lean() as any
    : voiceCalls.find(call => call.id === id);
  if (!existingCall) return res.status(404).json({ error: "التسجيل الصوتي غير موجود" });
  const patient = await findPatientById(existingCall.patientId);
  if (!patient || !canAccessCall(authUser, existingCall, patient)) {
    return res.status(403).json({ error: "لا تملك صلاحية حذف هذا التسجيل الصوتي." });
  }
  if (mongoEnabled) {
    const deleted = await VoiceCallModel.findOneAndDelete({ id });
    if (!deleted) return res.status(404).json({ error: "التسجيل الصوتي غير موجود" });
    if (!await auditChangeOrRespond(req, res, authUser, "call.delete", "call", id)) return;
    return res.json({ success: true, message: "تم حذف التسجيل الصوتي بنجاح" });
  }
  const index = voiceCalls.findIndex(c => c.id === id);
  if (index !== -1) {
    voiceCalls.splice(index, 1);
    persistJson(callsFile, voiceCalls);
    if (!await auditChangeOrRespond(req, res, authUser, "call.delete", "call", id)) return;
    return res.json({ success: true, message: "تم حذف التسجيل الصوتي بنجاح" });
  }
  res.status(404).json({ error: "التسجيل الصوتي غير موجود" });
});

// ==========================================
// Doctor <-> Patient Messaging (used by ChatWidget)
// ==========================================

interface StoredChatMessage {
  id: string;
  senderId: string;
  senderRole: "doctor" | "patient";
  recipientDoctorId?: string;
  text: string;
  sentAt: string;
}

interface ConversationRecord {
  patientId: string;
  messages: StoredChatMessage[];
  readByDoctorAt?: string;
  readByPatientAt?: string;
}

const conversations: Record<string, ConversationRecord> = {};

function getOrCreateConversation(patientId: string): ConversationRecord {
  if (!conversations[patientId]) {
    conversations[patientId] = { patientId, messages: [] };
  }
  return conversations[patientId];
}

function doctorConversationMessages(doctorId: string, patientId: string, messages: StoredChatMessage[]) {
  return messages.filter(message =>
    message.senderId === doctorId ||
    message.recipientDoctorId === doctorId ||
    (message.senderRole === "patient" && !message.recipientDoctorId && message.senderId === patientId)
  );
}

app.get("/api/doctors", requireAuth as any, async (req, res) => {
  const doctors = mongoEnabled
    ? await UserModel.find({
      role: UserRole.DOCTOR,
      verificationStatus: "approved",
      reviewedBy: { $exists: true, $ne: "" },
      approvedAt: { $exists: true, $ne: "" },
      ...(IS_PRODUCTION ? { id: { $nin: [...DEMO_USER_IDS] } } : {})
    }).lean()
    : users.filter(u =>
      u.role === UserRole.DOCTOR &&
      isDoctorApproved(u) &&
      !(IS_PRODUCTION && DEMO_USER_IDS.has(u.id))
    );
  res.json(doctors.filter(isDoctorApproved).map(publicUser));
});

app.get("/api/doctors/me", requireAuth as any, requireRoles(UserRole.DOCTOR) as any, async (req, res) => {
  const authUser = (req as express.Request & { authUser?: any }).authUser;
  res.json(publicUser(authUser));
});

function isAllowedVerificationDocument(name: string, mimeType: string, dataUrl: string): boolean {
  if (!["application/pdf", "image/jpeg", "image/png"].includes(mimeType)) return false;
  if (!name?.trim() || !dataUrl.startsWith(`data:${mimeType};base64,`)) return false;
  const base64 = dataUrl.slice(dataUrl.indexOf(",") + 1);
  if (!base64 || base64.length > 11 * 1024 * 1024) return false;
  return true;
}

async function findDoctorVerificationById(id: string): Promise<any | null> {
  if (mongoEnabled) return await DoctorVerificationModel.findOne({ id }).lean();
  return doctorVerifications.find(request => request.id === id) || null;
}

async function saveDoctorVerification(request: any): Promise<void> {
  if (mongoEnabled) {
    const entries = Object.entries(request).filter(([key]) => key !== "_id" && key !== "__v");
    const setValues = Object.fromEntries(entries.filter(([, value]) => value !== undefined));
    const unsetValues = Object.fromEntries(entries.filter(([, value]) => value === undefined).map(([key]) => [key, 1]));
    const update: Record<string, unknown> = { $set: setValues };
    if (Object.keys(unsetValues).length) update.$unset = unsetValues;
    await DoctorVerificationModel.findOneAndUpdate(
      { id: request.id },
      update,
      { upsert: true, new: true }
    );
  } else {
    const index = doctorVerifications.findIndex(item => item.id === request.id);
    if (index >= 0) doctorVerifications[index] = request;
    else doctorVerifications.unshift(request);
    persistJson(doctorVerificationsFile, doctorVerifications);
  }
}

app.get("/api/doctor-verifications/me", requireAuth as any, requireRoles(UserRole.DOCTOR) as any, async (req, res) => {
  const authUser = (req as express.Request & { authUser?: any }).authUser;
  const request = mongoEnabled
    ? await DoctorVerificationModel.findOne({ doctorId: authUser.id }).sort({ submittedAt: -1 }).lean()
    : [...doctorVerifications]
        .filter(item => item.doctorId === authUser.id)
        .sort((a, b) => b.submittedAt.localeCompare(a.submittedAt))[0] || null;
  res.json(request);
});

app.post("/api/doctor-verifications", requireAuth as any, requireRoles(UserRole.DOCTOR) as any, async (req, res) => {
  const authUser = (req as express.Request & { authUser?: any }).authUser;
  const {
    specialty,
    specialtyLabel,
    licenseNumber,
    professionalInfo,
    yearsOfExperience,
    documents
  } = req.body || {};

  if (!String(specialty || "").trim() || !String(specialtyLabel || "").trim() ||
      !String(licenseNumber || "").trim() || !String(professionalInfo || "").trim()) {
    return res.status(400).json({ error: "يرجى استكمال التخصص ورقم الترخيص والبيانات المهنية." });
  }
  if (!Array.isArray(documents) || documents.length === 0) {
    return res.status(400).json({ error: "يجب رفع مستند تحقق واحد على الأقل." });
  }
  if (documents.length > 5 || documents.some((document: any) =>
    !isAllowedVerificationDocument(document.name, document.mimeType, document.dataUrl))) {
    return res.status(400).json({ error: "المستندات يجب أن تكون PDF أو JPG أو PNG وبحجم لا يتجاوز 8 ميجابايت." });
  }

  const existing = mongoEnabled
    ? await DoctorVerificationModel.findOne({ doctorId: authUser.id }).sort({ submittedAt: -1 }).lean()
    : [...doctorVerifications]
        .filter(item => item.doctorId === authUser.id)
        .sort((a, b) => b.submittedAt.localeCompare(a.submittedAt))[0] || null;
  if (existing && ["pending", "under_review"].includes(existing.status)) {
    return res.status(409).json({ error: "يوجد طلب تحقق معلق بالفعل ولا يمكن تكراره." });
  }

  const now = new Date().toISOString();
  const reusableId = existing?.status === "more_info" ? existing.id : `verification-${Date.now()}-${crypto.randomBytes(3).toString("hex")}`;
  const request = {
    id: reusableId,
    doctorId: authUser.id,
    doctorName: authUser.name,
    email: authUser.email,
    specialty: String(specialty).trim(),
    specialtyLabel: String(specialtyLabel).trim(),
    licenseNumber: String(licenseNumber).trim(),
    professionalInfo: String(professionalInfo).trim(),
    yearsOfExperience: Math.max(0, Number(yearsOfExperience) || 0),
    documents: documents.map((document: any) => ({
      name: String(document.name).trim(),
      mimeType: document.mimeType,
      dataUrl: document.dataUrl,
      uploadedAt: now
    })),
    status: "pending",
    reviewerId: undefined,
    reviewerName: undefined,
    reviewerNote: undefined,
    rejectionReason: undefined,
    submittedAt: now,
    updatedAt: now,
    decisions: [
      ...(existing?.status === "more_info" ? existing.decisions || [] : []),
      {
        action: "submitted",
        adminId: undefined,
        adminName: undefined,
        note: "تم إرسال طلب التحقق",
        createdAt: now
      }
    ]
  };

  await saveDoctorVerification(request);
  await createNotification(authUser.id, {
    type: "verification",
    title: "تم إرسال طلب التحقق",
    message: "تم استلام طلب التحقق وبانتظار مراجعة فريق الإدارة.",
    relatedEntity: "doctor-verification",
    relatedId: request.id,
    eventKey: `${request.id}:submitted`
  });
  io.to(authUser.id).emit("verification_status", { requestId: request.id, status: "pending" });
  await createAuditLog(req, authUser, "doctor.verification.submit", "doctor-verification", request.id);
  res.status(201).json(request);
});

app.get("/api/admin/doctor-verifications", requireAuth as any, requireRoles(UserRole.ADMIN) as any, async (req, res) => {
  const status = typeof req.query.status === "string" ? req.query.status : "all";
  const search = typeof req.query.search === "string" ? req.query.search.trim().toLowerCase() : "";
  const page = Math.max(1, Number(req.query.page) || 1);
  const pageSize = Math.min(50, Math.max(1, Number(req.query.pageSize) || 10));

  let requests = mongoEnabled
    ? await DoctorVerificationModel.find().sort({ submittedAt: -1 }).lean()
    : [...doctorVerifications].sort((a, b) => b.submittedAt.localeCompare(a.submittedAt));
  if (status !== "all") requests = requests.filter(request => request.status === status);
  if (search) {
    requests = requests.filter(request =>
      `${request.doctorName} ${request.email} ${request.specialtyLabel} ${request.licenseNumber}`
        .toLowerCase()
        .includes(search)
    );
  }
  const total = requests.length;
  const paginated = requests.slice((page - 1) * pageSize, page * pageSize);
  res.json({ requests: paginated, total, page, pageSize });
});

app.get("/api/admin/doctor-verifications/:id", requireAuth as any, requireRoles(UserRole.ADMIN) as any, async (req, res) => {
  const request = await findDoctorVerificationById(req.params.id);
  if (!request) return res.status(404).json({ error: "طلب التحقق غير موجود." });
  if (request.status === "pending") {
    const authUser = (req as express.Request & { authUser?: any }).authUser;
    request.status = "under_review";
    request.updatedAt = new Date().toISOString();
    request.decisions = [...(request.decisions || []), {
      action: "under_review",
      adminId: authUser.id,
      adminName: authUser.name,
      note: "تم فتح طلب التحقق للمراجعة",
      createdAt: request.updatedAt
    }];
    await saveDoctorVerification(request);
  }
  res.json(request);
});

app.post("/api/admin/doctor-verifications/:id/decision", requireAuth as any, requireRoles(UserRole.ADMIN) as any, async (req, res) => {
  const request = await findDoctorVerificationById(req.params.id);
  if (!request) return res.status(404).json({ error: "طلب التحقق غير موجود." });

  const action = req.body?.action;
  const note = typeof req.body?.note === "string" ? req.body.note.trim() : "";
  const reason = typeof req.body?.reason === "string" ? req.body.reason.trim() : "";
  if (!["approved", "rejected", "more_info"].includes(action)) {
    return res.status(400).json({ error: "قرار التحقق غير صالح." });
  }
  if (action === "rejected" && !reason) {
    return res.status(400).json({ error: "سبب رفض الطلب مطلوب." });
  }
  if (action === "more_info" && !note) {
    return res.status(400).json({ error: "يرجى كتابة المعلومات المطلوبة من الطبيب." });
  }

  const authUser = (req as express.Request & { authUser?: any }).authUser;
  const now = new Date().toISOString();
  const status = action;
  request.status = status;
  request.updatedAt = now;
  request.reviewerId = authUser.id;
  request.reviewerName = authUser.name;
  request.reviewerNote = note || undefined;
  request.rejectionReason = action === "rejected" ? reason : undefined;
  request.decisions = [...(request.decisions || []), {
    action,
    adminId: authUser.id,
    adminName: authUser.name,
    note: note || undefined,
    reason: action === "rejected" ? reason : undefined,
    createdAt: now
  }];
  await saveDoctorVerification(request);

  const doctorUpdates: Record<string, unknown> = {};
  if (action === "approved") {
    doctorUpdates.verificationStatus = "approved";
    doctorUpdates.specialty = request.specialty;
    doctorUpdates.specialtyLabel = request.specialtyLabel;
    doctorUpdates.approvedAt = now;
    doctorUpdates.rejectedAt = undefined;
    doctorUpdates.rejectionReason = undefined;
  } else if (action === "rejected") {
    doctorUpdates.verificationStatus = "rejected";
    doctorUpdates.rejectedAt = now;
    doctorUpdates.approvedAt = undefined;
    doctorUpdates.rejectionReason = reason;
  } else {
    doctorUpdates.verificationStatus = "pending";
  }
  doctorUpdates.reviewedBy = authUser.id;
  doctorUpdates.reviewedByName = authUser.name;
  doctorUpdates.reviewedAt = now;
  const doctorSet = Object.fromEntries(
    Object.entries(doctorUpdates).filter(([, value]) => value !== undefined)
  );
  const doctorUnset = Object.fromEntries(
    Object.entries(doctorUpdates).filter(([, value]) => value === undefined).map(([key]) => [key, 1])
  );
  if (mongoEnabled) {
    const update: Record<string, unknown> = { $set: doctorSet };
    if (Object.keys(doctorUnset).length) update.$unset = doctorUnset;
    await UserModel.findOneAndUpdate({ id: request.doctorId }, update);
  } else {
    const doctor = users.find(user => user.id === request.doctorId);
    if (doctor) Object.assign(doctor, doctorUpdates);
    if (doctor) {
      for (const key of Object.keys(doctorUnset)) delete (doctor as any)[key];
    }
    persistJson(usersFile, users);
  }

  const messages: Record<string, string> = {
    approved: "تم اعتماد حسابك الطبي بنجاح.",
    rejected: `تم رفض طلب التحقق. السبب: ${reason}`,
    more_info: `مطلوب معلومات إضافية: ${note}`
  };
  await createNotification(request.doctorId, {
    type: "verification",
    title: "تحديث حالة التحقق",
    message: messages[action],
    relatedEntity: "doctor-verification",
    relatedId: request.id,
    eventKey: `${request.id}:${action}:${now}`
  });
  io.to(request.doctorId).emit("verification_status", { requestId: request.id, status });
  if (action !== "approved") terminateLiveCallsForUser(request.doctorId);
  await createAuditLog(req, authUser, `doctor.verification.${action}`, "doctor-verification", request.id);
  res.json(request);
});

app.get("/api/admin/doctors", requireAuth as any, requireRoles(UserRole.ADMIN) as any, async (req, res) => {
  const requestedStatus = typeof req.query.status === "string" ? req.query.status : "all";
  const allDoctors: any[] = mongoEnabled
    ? await UserModel.find({
      role: UserRole.DOCTOR,
      ...(IS_PRODUCTION ? { id: { $nin: [...DEMO_USER_IDS] } } : {})
    }).lean()
    : users.filter(user =>
      user.role === UserRole.DOCTOR && !(IS_PRODUCTION && DEMO_USER_IDS.has(user.id))
    );

  const matchingDoctors = allDoctors.filter(doctor =>
    requestedStatus === "all" || doctorApprovalStatus(doctor) === requestedStatus
  );
  const response = await Promise.all(matchingDoctors.map(async doctor => {
    const verification = mongoEnabled
      ? await DoctorVerificationModel.findOne({ doctorId: doctor.id }).sort({ submittedAt: -1 }).lean()
      : [...doctorVerifications]
          .filter(request => request.doctorId === doctor.id)
          .sort((a, b) => b.submittedAt.localeCompare(a.submittedAt))[0] || null;
    return {
      ...publicUser(doctor),
      verificationStatus: doctorApprovalStatus(doctor),
      latestVerification: verification
    };
  }));
  res.json(response);
});

app.post("/api/admin/doctors/:id/status", requireAuth as any, requireRoles(UserRole.ADMIN) as any, async (req, res) => {
  const { status, reason } = req.body || {};
  const rejectionReason = typeof reason === "string" ? reason.trim() : "";
  if (!["approved", "rejected", "suspended"].includes(status)) {
    return res.status(400).json({ error: "حالة اعتماد الطبيب غير صالحة." });
  }
  if (status === "rejected" && !rejectionReason) {
    return res.status(400).json({ error: "سبب رفض الطبيب مطلوب." });
  }

  const authUser = (req as express.Request & { authUser?: any }).authUser;
  const doctor = mongoEnabled
    ? await UserModel.findOne({ id: req.params.id, role: UserRole.DOCTOR }).lean()
    : users.find(user => user.id === req.params.id && user.role === UserRole.DOCTOR);
  if (!doctor) return res.status(404).json({ error: "الطبيب غير موجود." });

  const now = new Date().toISOString();
  const updates: Record<string, unknown> = {
    verificationStatus: status,
    reviewedBy: authUser.id,
    reviewedByName: authUser.name,
    reviewedAt: now
  };
  const unset: Record<string, 1> = {};
  if (status === "approved") {
    updates.approvedAt = now;
    unset.rejectionReason = 1;
    unset.rejectedAt = 1;
  } else if (status === "rejected") {
    updates.rejectedAt = now;
    updates.rejectionReason = rejectionReason;
    unset.approvedAt = 1;
  }

  let updatedDoctor: any;
  if (mongoEnabled) {
    const update: Record<string, unknown> = { $set: updates };
    if (Object.keys(unset).length) update.$unset = unset;
    updatedDoctor = await UserModel.findOneAndUpdate(
      { id: req.params.id, role: UserRole.DOCTOR },
      update,
      { new: true }
    ).lean();
  } else {
    updatedDoctor = Object.assign(doctor, updates);
    if (status !== "rejected") delete updatedDoctor.rejectionReason;
    if (status !== "approved") delete updatedDoctor.approvedAt;
    if (status !== "rejected") delete updatedDoctor.rejectedAt;
    persistJson(usersFile, users);
  }

  if (status === "approved" || status === "rejected") {
    const latestVerification = mongoEnabled
      ? await DoctorVerificationModel.findOne({ doctorId: req.params.id }).sort({ submittedAt: -1 }).lean()
      : [...doctorVerifications]
          .filter(request => request.doctorId === req.params.id)
          .sort((a, b) => b.submittedAt.localeCompare(a.submittedAt))[0] || null;
    if (latestVerification) {
      latestVerification.status = status;
      latestVerification.updatedAt = now;
      latestVerification.reviewerId = authUser.id;
      latestVerification.reviewerName = authUser.name;
      latestVerification.rejectionReason = status === "rejected" ? rejectionReason : undefined;
      latestVerification.decisions = [...(latestVerification.decisions || []), {
        action: status,
        adminId: authUser.id,
        adminName: authUser.name,
        reason: status === "rejected" ? rejectionReason : undefined,
        createdAt: now
      }];
      await saveDoctorVerification(latestVerification);
    }
  }

  const statusMessages: Record<string, string> = {
    approved: "تم اعتماد حسابك الطبي ويمكنك الآن الوصول إلى المرضى المعينين لك.",
    rejected: `تم رفض حسابك الطبي. السبب: ${rejectionReason}`,
    suspended: "تم تعليق حسابك الطبي مؤقتاً، ولا يمكنك الوصول إلى بيانات المرضى."
  };
  await createNotification(req.params.id, {
    type: "verification",
    title: "تحديث حالة الحساب الطبي",
    message: statusMessages[status],
    relatedEntity: "doctor",
    relatedId: req.params.id,
    eventKey: `doctor-status:${req.params.id}:${status}:${now}`
  });
  io.to(req.params.id).emit("verification_status", { status });
  if (status !== "approved") terminateLiveCallsForUser(req.params.id);
  await createAuditLog(req, authUser, `doctor.status.${status}`, "doctor", req.params.id);
  res.json({
    ...publicUser(updatedDoctor),
    verificationStatus: doctorApprovalStatus(updatedDoctor)
  });
});

app.patch("/api/doctors/:id", requireAuth as any, async (req, res) => {
  const authUser = (req as express.Request & { authUser?: any }).authUser;
  if (authUser.role !== UserRole.ADMIN && authUser.id !== req.params.id) {
    return res.status(403).json({ error: "لا يمكنك تعديل ملف طبيب آخر." });
  }
  const allowed = [
    "name", "avatarUrl", "specialty", "specialties", "phone", "qualifications",
    "university", "yearsOfExperience", "certifications", "professionalAchievements",
    "description", "areasOfExpertise", "languages", "availability"
  ];
  const updates: Record<string, unknown> = {};
  for (const key of allowed) {
    if (req.body[key] !== undefined) updates[key] = req.body[key];
  }
  if (mongoEnabled) {
    const doctor = await UserModel.findOneAndUpdate(
      { id: req.params.id, role: UserRole.DOCTOR },
      { $set: updates },
      { new: true }
    ).lean();
    if (!doctor) return res.status(404).json({ error: "الطبيب غير موجود." });
    return res.json(publicUser(doctor));
  }
  const doctor = users.find(u => u.id === req.params.id && u.role === UserRole.DOCTOR) as any;
  if (!doctor) return res.status(404).json({ error: "الطبيب غير موجود." });
  Object.assign(doctor, updates);
  res.json(publicUser(doctor));
});

app.get("/api/conversations", requireAuth as any, requireRoles(UserRole.DOCTOR, UserRole.ADMIN) as any, async (req, res) => {
  const authUser = (req as express.Request & { authUser?: any }).authUser;
  if (authUser.role === UserRole.DOCTOR && !isDoctorApproved(authUser)) {
    return res.status(403).json({ error: "حسابك الطبي قيد الاعتماد ولا يملك صلاحية عرض المحادثات." });
  }
  const patientUsers = await findAssignedPatients(authUser);

  const list = await Promise.all(patientUsers.map(async p => {
    const conv = mongoEnabled
      ? ((await ConversationModel.findOne({ patientId: p.id }).lean() as ConversationRecord | null) || getOrCreateConversation(p.id))
      : conversations[p.id];
    const messages = authUser.role === UserRole.DOCTOR
      ? doctorConversationMessages(authUser.id, p.id, conv?.messages || [])
      : conv?.messages || [];
    const lastMsg = messages[messages.length - 1];
    const unreadCount = messages.filter(
      m => m.senderRole === "patient" && (!conv?.readByDoctorAt || m.sentAt > conv.readByDoctorAt)
    ).length;

    return {
      patientId: p.id,
      patientName: p.name,
      lastMessage: lastMsg?.text,
      lastMessageAt: lastMsg?.sentAt,
      unreadCount
    };
  }));

  if (!await auditChangeOrRespond(req, res, authUser, "conversation.list.read", "patient", "assigned")) return;
  res.json(list);
});

// Patient-facing view of their own conversation, including their own unread count
// (messages sent by the doctor that the patient hasn't opened yet).
app.get("/api/conversations/:patientId/patient-summary", requireAuth as any, async (req, res) => {
  const { patientId } = req.params;
  const authUser = (req as express.Request & { authUser?: any }).authUser;
  const requestedDoctorId = typeof req.query.doctorId === "string" ? req.query.doctorId : undefined;
  if (authUser.role === UserRole.DOCTOR && requestedDoctorId && requestedDoctorId !== authUser.id) {
    return res.status(403).json({ error: "لا يمكنك عرض محادثة طبيب آخر." });
  }
  const doctorId = authUser.role === UserRole.DOCTOR ? authUser.id : requestedDoctorId;
  if (!await hasPatientAccess(authUser, patientId)) {
    return res.status(403).json({ error: "لا تملك صلاحية عرض محادثة هذا المريض." });
  }
  const conv = mongoEnabled
    ? ((await ConversationModel.findOne({ patientId }).lean() as ConversationRecord | null) || getOrCreateConversation(patientId))
    : getOrCreateConversation(patientId);
  const scopedMessages = doctorId
    ? (conv?.messages || []).filter(message =>
        message.senderId === doctorId ||
        message.recipientDoctorId === doctorId ||
        (!message.recipientDoctorId && message.senderId === patientId)
      )
    : (conv?.messages || []);
  const unreadCount = scopedMessages.filter(
    m => m.senderRole === "doctor" && (!conv.readByPatientAt || m.sentAt > conv.readByPatientAt)
  ).length;
  if (!await auditChangeOrRespond(req, res, authUser, "conversation.read", "patient", patientId)) return;
  res.json({ messages: scopedMessages, unreadCount });
});

app.get("/api/conversations/:patientId/messages", requireAuth as any, async (req, res) => {
  const { patientId } = req.params;
  const authUser = (req as express.Request & { authUser?: any }).authUser;
  if (!await hasPatientAccess(authUser, patientId)) {
    return res.status(403).json({ error: "لا تملك صلاحية عرض محادثة هذا المريض." });
  }
  const conv = mongoEnabled
    ? ((await ConversationModel.findOne({ patientId }).lean() as ConversationRecord | null) || getOrCreateConversation(patientId))
    : getOrCreateConversation(patientId);
  if (!await auditChangeOrRespond(req, res, authUser, "conversation.messages.read", "patient", patientId)) return;
  res.json(authUser.role === UserRole.DOCTOR
    ? doctorConversationMessages(authUser.id, patientId, conv?.messages || [])
    : conv?.messages || []);
});

app.post("/api/conversations/:patientId/messages", requireAuth as any, async (req, res) => {
  const { patientId } = req.params;
  const { text, senderId, senderRole, recipientDoctorId } = req.body || {};
  const authUser = (req as express.Request & { authUser?: any }).authUser;
  if (authUser.role === UserRole.DOCTOR && !isDoctorApproved(authUser)) {
    return res.status(403).json({ error: "حسابك الطبي قيد الاعتماد ولا يملك صلاحية إرسال الرسائل." });
  }

  if (!text || !senderId || !senderRole) {
    return res.status(400).json({ error: "بيانات الرسالة ناقصة." });
  }
  if (authUser.id !== senderId || authUser.role !== senderRole) {
    return res.status(403).json({ error: "هوية المرسل غير متطابقة مع الجلسة." });
  }
  if ((authUser.role !== UserRole.PATIENT && authUser.role !== UserRole.DOCTOR) ||
      !await hasPatientAccess(authUser, patientId)) {
    return res.status(403).json({ error: "لا تملك صلاحية إرسال رسالة في محادثة هذا المريض." });
  }
  if (authUser.role === UserRole.DOCTOR && recipientDoctorId && recipientDoctorId !== authUser.id) {
    return res.status(403).json({ error: "لا يمكنك إرسال رسالة بهوية طبيب آخر." });
  }
  if (authUser.role === UserRole.PATIENT) {
    if (!recipientDoctorId || typeof recipientDoctorId !== "string") {
      return res.status(400).json({ error: "يرجى اختيار طبيب قبل إرسال الرسالة." });
    }
    const selectedDoctor = await findUserById(recipientDoctorId);
    if (!selectedDoctor || !isDoctorApproved(selectedDoctor)) {
      return res.status(403).json({ error: "الطبيب المختار غير متاح للمحادثة." });
    }
  }
  const message: StoredChatMessage = {
    id: `msg-${Date.now()}`,
    senderId: authUser.id,
    senderRole: authUser.role,
    recipientDoctorId: typeof recipientDoctorId === "string" ? recipientDoctorId : undefined,
    text,
    sentAt: new Date().toISOString()
  };
  if (mongoEnabled) {
    await ConversationModel.findOneAndUpdate(
      { patientId },
      { $setOnInsert: { patientId }, $push: { messages: message } },
      { upsert: true, new: true }
    );
  } else {
    const conv = getOrCreateConversation(patientId);
    conv.messages.push(message);
  }

  if (!await auditChangeOrRespond(req, res, authUser, "conversation.message.create", "patient", patientId)) return;
  res.status(201).json(message);
});

app.post("/api/conversations/:patientId/read", requireAuth as any, async (req, res) => {
  const { patientId } = req.params;
  const { role } = req.body || {}; // "doctor" (default, for backward compatibility) | "patient"
  const authUser = (req as express.Request & { authUser?: any }).authUser;
  const effectiveRole = role === "patient" ? "patient" : "doctor";
  if (authUser.role !== effectiveRole) {
    return res.status(403).json({ error: "نوع دور القراءة غير متطابق مع الجلسة." });
  }
  if (!await hasPatientAccess(authUser, patientId)) {
    return res.status(403).json({ error: "لا تملك صلاحية تحديث قراءة محادثة هذا المريض." });
  }
  const readAt = new Date().toISOString();
  if (mongoEnabled) {
    await ConversationModel.findOneAndUpdate(
      { patientId },
      effectiveRole === "patient" ? { $set: { readByPatientAt: readAt } } : { $set: { readByDoctorAt: readAt } },
      { upsert: true }
    );
  } else {
    const conv = getOrCreateConversation(patientId);
    if (effectiveRole === "patient") conv.readByPatientAt = readAt;
    else conv.readByDoctorAt = readAt;
  }
  if (!await auditChangeOrRespond(req, res, authUser, "conversation.read", "patient", patientId)) return;
  res.json({ success: true });
});

// ==========================================
// Real-time signaling for voice/video calls (WebRTC via Socket.io)
// ==========================================

type LiveCall = {
  callerId: string;
  calleeId: string;
  status: "ringing" | "accepted";
  timeout?: ReturnType<typeof setTimeout>;
};
const liveCalls = new Map<string, LiveCall>();
const CALL_INVITATION_TIMEOUT_MS = 60_000;

function liveCallKey(firstId: string, secondId: string): string {
  return JSON.stringify([firstId, secondId].sort());
}

function removeLiveCall(key: string, call: LiveCall): void {
  if (call.timeout) clearTimeout(call.timeout);
  if (liveCalls.get(key) === call) liveCalls.delete(key);
}

function terminateLiveCallsForUser(userId: string): void {
  for (const [key, call] of liveCalls) {
    if (call.callerId !== userId && call.calleeId !== userId) continue;
    removeLiveCall(key, call);
    const otherUserId = call.callerId === userId ? call.calleeId : call.callerId;
    io.to(userId).emit("call:end", { fromUserId: otherUserId });
    io.to(otherUserId).emit("call:end", { fromUserId: userId });
  }
}

async function canCallUser(callerId: string, recipientId: string): Promise<boolean> {
  const caller = await findUserById(callerId);
  const recipient = await findUserById(recipientId);
  if (!caller || !recipient) return false;

  const patient = caller.role === UserRole.PATIENT ? caller : recipient;
  const doctor = caller.role === UserRole.DOCTOR ? caller : recipient;
  if (patient.role !== UserRole.PATIENT || doctor.role !== UserRole.DOCTOR) return false;
  if (!isDoctorApproved(doctor)) return false;

  const patientRecord = await findPatientById(patient.id);
  return !!patientRecord && canAccessPatient(doctor, patientRecord);
}

io.on("connection", (socket) => {
  const callerId = socket.data.userId as string;
  const authTimer = setTimeout(
    () => socket.disconnect(true),
    Math.max(0, socket.data.authExpiresAt * 1000 - Date.now())
  );
  authTimer.unref();
  const rejectCall = () => socket.emit("call:error", { message: "المكالمة غير مصرح بها أو لم تعد متاحة." });

  socket.on("call:invite", async (payload: { toUserId?: unknown; callType?: unknown }) => {
    try {
      const recipientId = payload?.toUserId;
      const callType = payload?.callType;
      if (typeof recipientId !== "string" || !recipientId || recipientId === callerId ||
          (callType !== "audio" && callType !== "video") ||
          !await canCallUser(callerId, recipientId)) {
        rejectCall();
        return;
      }

      const key = liveCallKey(callerId, recipientId);
      if (liveCalls.has(key)) {
        rejectCall();
        return;
      }

      const caller = await findUserById(callerId);
      if (!caller) {
        rejectCall();
        return;
      }
      if (liveCalls.has(key)) {
        rejectCall();
        return;
      }
      const call: LiveCall = { callerId, calleeId: recipientId, status: "ringing" };
      call.timeout = setTimeout(() => {
        if (liveCalls.get(key) !== call) return;
        removeLiveCall(key, call);
        io.to(callerId).emit("call:end", { fromUserId: recipientId });
        io.to(recipientId).emit("call:end", { fromUserId: callerId });
      }, CALL_INVITATION_TIMEOUT_MS);
      call.timeout.unref();
      liveCalls.set(key, call);
      io.to(recipientId).emit("call:incoming", {
        fromUserId: callerId,
        fromName: caller.name,
        callType
      });
    } catch (error) {
      console.error("Socket call invitation failed.", error);
      rejectCall();
    }
  });

  socket.on("call:accept", (payload: { toUserId?: unknown }) => {
    const recipientId = payload?.toUserId;
    if (typeof recipientId !== "string") return rejectCall();
    const key = liveCallKey(callerId, recipientId);
    const call = liveCalls.get(key);
    if (!call || call.status !== "ringing" || call.callerId !== recipientId || call.calleeId !== callerId) {
      rejectCall();
      return;
    }
    call.status = "accepted";
    if (call.timeout) clearTimeout(call.timeout);
    call.timeout = undefined;
    io.to(recipientId).emit("call:accepted", { fromUserId: callerId });
  });

  socket.on("call:reject", (payload: { toUserId?: unknown }) => {
    const recipientId = payload?.toUserId;
    if (typeof recipientId !== "string") return rejectCall();
    const key = liveCallKey(callerId, recipientId);
    const call = liveCalls.get(key);
    if (!call || call.status !== "ringing" || call.callerId !== recipientId || call.calleeId !== callerId) {
      rejectCall();
      return;
    }
    removeLiveCall(key, call);
    io.to(recipientId).emit("call:rejected", { fromUserId: callerId });
  });

  socket.on("call:offer", (payload: { toUserId?: unknown; sdp?: unknown }) => {
    const recipientId = payload?.toUserId;
    const call = typeof recipientId === "string" ? liveCalls.get(liveCallKey(callerId, recipientId)) : undefined;
    if (!call || call.status !== "accepted" || call.callerId !== callerId || call.calleeId !== recipientId || !payload.sdp) {
      rejectCall();
      return;
    }
    io.to(recipientId).emit("call:offer", { fromUserId: callerId, sdp: payload.sdp });
  });

  socket.on("call:answer", (payload: { toUserId?: unknown; sdp?: unknown }) => {
    const recipientId = payload?.toUserId;
    const call = typeof recipientId === "string" ? liveCalls.get(liveCallKey(callerId, recipientId)) : undefined;
    if (!call || call.status !== "accepted" || call.calleeId !== callerId || call.callerId !== recipientId || !payload.sdp) {
      rejectCall();
      return;
    }
    io.to(recipientId).emit("call:answer", { fromUserId: callerId, sdp: payload.sdp });
  });

  socket.on("call:ice-candidate", (payload: { toUserId?: unknown; candidate?: unknown }) => {
    const recipientId = payload?.toUserId;
    const call = typeof recipientId === "string" ? liveCalls.get(liveCallKey(callerId, recipientId)) : undefined;
    if (!call || call.status !== "accepted" || !payload.candidate ||
        !((call.callerId === callerId && call.calleeId === recipientId) ||
          (call.calleeId === callerId && call.callerId === recipientId))) {
      rejectCall();
      return;
    }
    io.to(recipientId).emit("call:ice-candidate", { fromUserId: callerId, candidate: payload.candidate });
  });

  socket.on("call:end", (payload: { toUserId?: unknown }) => {
    const recipientId = payload?.toUserId;
    if (typeof recipientId !== "string") return rejectCall();
    const key = liveCallKey(callerId, recipientId);
    const call = liveCalls.get(key);
    const expectedRecipient = call?.callerId === callerId ? call.calleeId : call?.callerId;
    if (!call || expectedRecipient !== recipientId) {
      rejectCall();
      return;
    }
    removeLiveCall(key, call);
    io.to(recipientId).emit("call:end", { fromUserId: callerId });
  });

  socket.on("disconnect", () => {
    clearTimeout(authTimer);
    if (io.sockets.adapter.rooms.get(callerId)?.size) return;
    for (const [key, call] of liveCalls) {
      if (call.callerId !== callerId && call.calleeId !== callerId) continue;
      removeLiveCall(key, call);
      const recipientId = call.callerId === callerId ? call.calleeId : call.callerId;
      io.to(recipientId).emit("call:end", { fromUserId: callerId });
    }
  });

  // Handle real-time notification requests
  socket.on("notification:get", async () => {
    try {
      const userNotifications: any[] = [];
      if (mongoEnabled) {
        const dbNotifications = await NotificationModel.find({ recipientId: callerId })
          .sort({ createdAt: -1 })
          .limit(50)
          .lean();
        userNotifications.push(...dbNotifications);
      } else {
        userNotifications.push(...notifications.filter(n => n.recipientId === callerId).sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 50));
      }
      socket.emit("notification:list", userNotifications);
    } catch (error) {
      console.error("Failed to fetch notifications via Socket.IO:", error);
    }
  });

  // Handle marking notification as read via Socket.IO
  socket.on("notification:read", async (notificationId: string) => {
    try {
      if (mongoEnabled) {
        const updated = await NotificationModel.findOneAndUpdate(
          { id: notificationId, recipientId: callerId },
          { $set: { read: true } },
          { new: true }
        ).lean();
        if (updated) {
          socket.emit("notification:read:confirm", { id: notificationId, read: true });
        }
      } else {
        const notification = notifications.find(n => n.id === notificationId && n.recipientId === callerId);
        if (notification) {
          notification.read = true;
          try {
            persistJson(notificationsFile, notifications);
          } catch (error) {
            // ignore
          }
          socket.emit("notification:read:confirm", { id: notificationId, read: true });
        }
      }
    } catch (error) {
      console.error("Failed to mark notification as read via Socket.IO:", error);
    }
  });
});

// ==========================================
// Serve Application Assets (Express + Vite)
// ==========================================

async function startServer() {
  try {
    await connectDatabase();
  } catch (error) {
    console.error("MongoDB connection failed; continuing in offline mode:", error);
    mongoEnabled = false;
  }
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({ server: { middlewareMode: true }, appType: "spa" });
    app.use(vite.middlewares);
    console.log("Mounted Vite middleware dynamically for development.");
  } else {
    const distPath = path.join(__dirname, "dist").replace(/dist[\\\/]dist$/, "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
    console.log(`Serving static production assets from ${distPath}`);
  }

  if (!process.env.VERCEL) {
    httpServer.listen(PORT, "0.0.0.0", () => {
      console.log(`Intelligent Medical Diagnostic App running on http://localhost:${PORT}`);
    });
  }
}

startServer();

export default app;
````

## File: graduation-project-main/STAGE4_PLAN.md
````markdown
# Stage 4 - Part A: Patient Medical History Access Control

## Backend: Patient Medical History API Routes

Adding to server.ts after existing notification routes:

1. GET /api/patients/:patientId/medical-history - Full medical history for assigned patients
2. GET /api/patients/:patientId/scans - Patient's scans with filters
3. GET /api/patients/:patientId/diagnoses - Patient's diagnoses
````

## File: graduation-project-main/test_server.ps1
````powershell
$process = Start-Process node -ArgumentList "dist/server.cjs" -NoNewWindow -PassThru
Start-Sleep 3
try {
    $result = Invoke-WebRequest -Uri "http://localhost:5000/api/health" -Method Get -TimeoutSec 5
    Write-Host "Status: $($result.StatusCode)"
    Write-Host "Response: $($result.Content)"
} catch {
    Write-Host "Error: $_"
}
````

## File: graduation-project-main/test-audio.mjs
````javascript
import http from 'http';

const testAudioData = "data:audio/webm;codecs=opus;base64,GkXfo59ChoEBQveBAULygQRC84EIQoKEd2VibUKHgQRChYECGFOAZwH/////////FUmpZpkq17GDD0JATYCGQ2hyb21lV0GGQ2hyb21lFlSua7+uvdeBAXPFh2kM2mX9x6yDgQKGhkFfT1BVU2Oik09wdXNIZWFkAQEAAIC7AAAAAADhjbWERqqWJwB+g0JATYCGQ2hyb21lV0GGQ2hyb21lFlSua7+uvdeBAXPFh2kM2mX9x6yDgQKGhkFfT1BVU2Oik09wdXNIZWFkAQEAAIC7AAAAAADhjbWERqqWJwB+g0JATYCGQ2hyb21lV0GGQ2hyb21lFlSua7+uvdeBAXPFh2kM2mX9x6yDgQKGhkFfT1BVU2Oik09wdXNIZWFkAQEAAIC7AAAAAADhjbWERqqWJwB+"; // tiny dummy webm

const data = JSON.stringify({
  patientId: 'test-patient',
  doctorId: 'test-doctor',
  audioData: testAudioData
});

const options = {
  hostname: 'localhost',
  port: 3000,
  path: '/api/calls',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': data.length
  }
};

const req = http.request(options, res => {
  let body = '';
  res.on('data', d => {
    body += d;
  });
  res.on('end', () => {
    console.log(`STATUS: ${res.statusCode}`);
    console.log(`BODY: ${body}`);
  });
});

req.on('error', error => {
  console.error(error);
});

req.write(data);
req.end();
````

## File: graduation-project-main/TODO_DB_MIGRATION_TRACKING.md
````markdown
# Tracking - disable Mongo / no database mode

- [x] Analyze server/db logic for offline mode
- [x] Confirm code paths use DISABLE_MONGODB=true to bypass Mongo
- [x] Update .env with DISABLE_MONGODB=true
- [x] Run app and verify login/register + diagnosis work without Mongo
````

## File: graduation-project-main/TODO_DB_MIGRATION.md
````markdown
# TODO - MongoDB + Mongoose Migration

- [x] Fix server.ts: add persistent JSON offline mode and Mongoose-ready dual storage.
- [ ] auth:
  - [x] POST /api/auth/register: bcrypt.hash(password) then persist
  - [x] POST /api/auth/login: bcrypt.compare(password) then return signed JWT + user
- [ ] seed:
  - [ ] If UserModel is empty: create doc-1 and pat-1 only with password "123456" hashed.
  - [x] Ensure seed doesn't create duplicates.
- [ ] scans:
  - [ ] GET /api/scans, DELETE /api/scans/:id, PUT /api/scans/:id/diagnosis use MedicalScanModel.
  - [ ] /api/diagnose: keep Gemini prompt+logic unchanged, but persist result using MedicalScanModel.create.
- [ ] dashboard stats and patients endpoints:
  - [ ] /api/dashboard/stats aggregates from Mongo.
  - [ ] /api/patients and PATCH /api/patients/:id use UserModel.
- [ ] calls (voice):
  - [ ] /api/calls and /api/calls/:patientId use VoiceCallModel.
- [ ] conversations:
  - [ ] Add routes:
    - GET /api/conversations
    - GET /api/conversations/:patientId
    - GET /api/conversations/:patientId/messages
    - POST /api/conversations/:patientId/messages
    - POST /api/conversations/:patientId/read
  - [ ] unreadCount logic using lastReadByDoctorAt/lastReadByPatientAt
- [ ] Ensure ESM compatibility in server.ts:
  - [ ] correct __dirname usage for production static serving.
- [x] Add offline mode entry: DISABLE_MONGODB=true.
- [ ] Run: npm run lint + npm run build
- [ ] Manual tests:
  - [ ] login/register
  - [ ] diagnose upload
  - [ ] send/read conversation messages
````

## File: graduation-project-main/tsconfig.json
````json
{
  "compilerOptions": {
    "target": "ES2022",
    "experimentalDecorators": true,
    "useDefineForClassFields": false,
    "module": "ESNext",
    "lib": [
      "ES2022",
      "DOM",
      "DOM.Iterable"
    ],
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "isolatedModules": true,
    "moduleDetection": "force",
    "allowJs": true,
    "jsx": "react-jsx",
    "paths": {
      "@/*": [
        "./*"
      ]
    },
    "allowImportingTsExtensions": true,
    "noEmit": true
  }
}
````

## File: graduation-project-main/tsconfig.tsbuildinfo
````
{"fileNames":["./node_modules/typescript/lib/lib.es5.d.ts","./node_modules/typescript/lib/lib.es2015.d.ts","./node_modules/typescript/lib/lib.es2016.d.ts","./node_modules/typescript/lib/lib.es2017.d.ts","./node_modules/typescript/lib/lib.es2018.d.ts","./node_modules/typescript/lib/lib.es2019.d.ts","./node_modules/typescript/lib/lib.es2020.d.ts","./node_modules/typescript/lib/lib.es2021.d.ts","./node_modules/typescript/lib/lib.es2022.d.ts","./node_modules/typescript/lib/lib.es2023.d.ts","./node_modules/typescript/lib/lib.es2024.d.ts","./node_modules/typescript/lib/lib.esnext.d.ts","./node_modules/typescript/lib/lib.dom.d.ts","./node_modules/typescript/lib/lib.dom.iterable.d.ts","./node_modules/typescript/lib/lib.es2015.core.d.ts","./node_modules/typescript/lib/lib.es2015.collection.d.ts","./node_modules/typescript/lib/lib.es2015.generator.d.ts","./node_modules/typescript/lib/lib.es2015.iterable.d.ts","./node_modules/typescript/lib/lib.es2015.promise.d.ts","./node_modules/typescript/lib/lib.es2015.proxy.d.ts","./node_modules/typescript/lib/lib.es2015.reflect.d.ts","./node_modules/typescript/lib/lib.es2015.symbol.d.ts","./node_modules/typescript/lib/lib.es2015.symbol.wellknown.d.ts","./node_modules/typescript/lib/lib.es2016.array.include.d.ts","./node_modules/typescript/lib/lib.es2016.intl.d.ts","./node_modules/typescript/lib/lib.es2017.arraybuffer.d.ts","./node_modules/typescript/lib/lib.es2017.date.d.ts","./node_modules/typescript/lib/lib.es2017.object.d.ts","./node_modules/typescript/lib/lib.es2017.sharedmemory.d.ts","./node_modules/typescript/lib/lib.es2017.string.d.ts","./node_modules/typescript/lib/lib.es2017.intl.d.ts","./node_modules/typescript/lib/lib.es2017.typedarrays.d.ts","./node_modules/typescript/lib/lib.es2018.asyncgenerator.d.ts","./node_modules/typescript/lib/lib.es2018.asynciterable.d.ts","./node_modules/typescript/lib/lib.es2018.intl.d.ts","./node_modules/typescript/lib/lib.es2018.promise.d.ts","./node_modules/typescript/lib/lib.es2018.regexp.d.ts","./node_modules/typescript/lib/lib.es2019.array.d.ts","./node_modules/typescript/lib/lib.es2019.object.d.ts","./node_modules/typescript/lib/lib.es2019.string.d.ts","./node_modules/typescript/lib/lib.es2019.symbol.d.ts","./node_modules/typescript/lib/lib.es2019.intl.d.ts","./node_modules/typescript/lib/lib.es2020.bigint.d.ts","./node_modules/typescript/lib/lib.es2020.date.d.ts","./node_modules/typescript/lib/lib.es2020.promise.d.ts","./node_modules/typescript/lib/lib.es2020.sharedmemory.d.ts","./node_modules/typescript/lib/lib.es2020.string.d.ts","./node_modules/typescript/lib/lib.es2020.symbol.wellknown.d.ts","./node_modules/typescript/lib/lib.es2020.intl.d.ts","./node_modules/typescript/lib/lib.es2020.number.d.ts","./node_modules/typescript/lib/lib.es2021.promise.d.ts","./node_modules/typescript/lib/lib.es2021.string.d.ts","./node_modules/typescript/lib/lib.es2021.weakref.d.ts","./node_modules/typescript/lib/lib.es2021.intl.d.ts","./node_modules/typescript/lib/lib.es2022.array.d.ts","./node_modules/typescript/lib/lib.es2022.error.d.ts","./node_modules/typescript/lib/lib.es2022.intl.d.ts","./node_modules/typescript/lib/lib.es2022.object.d.ts","./node_modules/typescript/lib/lib.es2022.string.d.ts","./node_modules/typescript/lib/lib.es2022.regexp.d.ts","./node_modules/typescript/lib/lib.es2023.array.d.ts","./node_modules/typescript/lib/lib.es2023.collection.d.ts","./node_modules/typescript/lib/lib.es2023.intl.d.ts","./node_modules/typescript/lib/lib.es2024.arraybuffer.d.ts","./node_modules/typescript/lib/lib.es2024.collection.d.ts","./node_modules/typescript/lib/lib.es2024.object.d.ts","./node_modules/typescript/lib/lib.es2024.promise.d.ts","./node_modules/typescript/lib/lib.es2024.regexp.d.ts","./node_modules/typescript/lib/lib.es2024.sharedmemory.d.ts","./node_modules/typescript/lib/lib.es2024.string.d.ts","./node_modules/typescript/lib/lib.esnext.array.d.ts","./node_modules/typescript/lib/lib.esnext.collection.d.ts","./node_modules/typescript/lib/lib.esnext.intl.d.ts","./node_modules/typescript/lib/lib.esnext.disposable.d.ts","./node_modules/typescript/lib/lib.esnext.promise.d.ts","./node_modules/typescript/lib/lib.esnext.decorators.d.ts","./node_modules/typescript/lib/lib.esnext.iterator.d.ts","./node_modules/typescript/lib/lib.esnext.float16.d.ts","./node_modules/typescript/lib/lib.esnext.error.d.ts","./node_modules/typescript/lib/lib.esnext.sharedmemory.d.ts","./node_modules/typescript/lib/lib.decorators.d.ts","./node_modules/typescript/lib/lib.decorators.legacy.d.ts","./graduation-project-main/node_modules/bson/bson.d.ts","./graduation-project-main/node_modules/mongoose/node_modules/mongodb/mongodb.d.ts","./graduation-project-main/node_modules/mongoose/types/aggregate.d.ts","./graduation-project-main/node_modules/mongoose/types/callback.d.ts","./graduation-project-main/node_modules/mongoose/types/collection.d.ts","./graduation-project-main/node_modules/mongoose/types/connection.d.ts","./graduation-project-main/node_modules/mongoose/types/cursor.d.ts","./graduation-project-main/node_modules/mongoose/types/document.d.ts","./graduation-project-main/node_modules/mongoose/types/error.d.ts","./graduation-project-main/node_modules/mongoose/types/expressions.d.ts","./graduation-project-main/node_modules/mongoose/types/helpers.d.ts","./graduation-project-main/node_modules/kareem/index.d.ts","./graduation-project-main/node_modules/mongoose/types/middlewares.d.ts","./graduation-project-main/node_modules/mongoose/types/indexes.d.ts","./graduation-project-main/node_modules/@standard-schema/spec/dist/index.d.ts","./graduation-project-main/node_modules/mongoose/types/models.d.ts","./graduation-project-main/node_modules/mongoose/types/mongooseoptions.d.ts","./graduation-project-main/node_modules/mongoose/types/pipelinestage.d.ts","./graduation-project-main/node_modules/mongoose/types/populate.d.ts","./graduation-project-main/node_modules/mongoose/types/query.d.ts","./graduation-project-main/node_modules/mongoose/types/schemaoptions.d.ts","./graduation-project-main/node_modules/mongoose/types/schematypes.d.ts","./graduation-project-main/node_modules/mongoose/types/session.d.ts","./graduation-project-main/node_modules/mongoose/types/types.d.ts","./graduation-project-main/node_modules/mongoose/types/utility.d.ts","./graduation-project-main/node_modules/mongoose/types/validation.d.ts","./graduation-project-main/node_modules/mongoose/types/inferschematype.d.ts","./graduation-project-main/node_modules/mongoose/types/inferhydrateddoctype.d.ts","./graduation-project-main/node_modules/mongoose/types/inferrawdoctype.d.ts","./graduation-project-main/node_modules/mongoose/types/virtuals.d.ts","./graduation-project-main/node_modules/mongoose/types/tracing.d.ts","./graduation-project-main/node_modules/mongoose/types/augmentations.d.ts","./graduation-project-main/node_modules/mongoose/types/index.d.ts","./graduation-project-main/db.ts","./node_modules/@types/node/compatibility/iterators.d.ts","./node_modules/@types/node/globals.typedarray.d.ts","./node_modules/@types/node/buffer.buffer.d.ts","./node_modules/@types/node/globals.d.ts","./node_modules/@types/node/web-globals/abortcontroller.d.ts","./node_modules/@types/node/web-globals/crypto.d.ts","./node_modules/@types/node/web-globals/domexception.d.ts","./node_modules/@types/node/web-globals/events.d.ts","./node_modules/undici-types/utility.d.ts","./node_modules/undici-types/header.d.ts","./node_modules/undici-types/readable.d.ts","./node_modules/undici-types/fetch.d.ts","./node_modules/undici-types/formdata.d.ts","./node_modules/undici-types/connector.d.ts","./node_modules/undici-types/client-stats.d.ts","./node_modules/undici-types/client.d.ts","./node_modules/undici-types/errors.d.ts","./node_modules/undici-types/dispatcher.d.ts","./node_modules/undici-types/global-dispatcher.d.ts","./node_modules/undici-types/global-origin.d.ts","./node_modules/undici-types/pool-stats.d.ts","./node_modules/undici-types/pool.d.ts","./node_modules/undici-types/handlers.d.ts","./node_modules/undici-types/balanced-pool.d.ts","./node_modules/undici-types/round-robin-pool.d.ts","./node_modules/undici-types/h2c-client.d.ts","./node_modules/undici-types/agent.d.ts","./node_modules/undici-types/mock-interceptor.d.ts","./node_modules/undici-types/mock-call-history.d.ts","./node_modules/undici-types/mock-agent.d.ts","./node_modules/undici-types/mock-client.d.ts","./node_modules/undici-types/mock-pool.d.ts","./node_modules/undici-types/snapshot-agent.d.ts","./node_modules/undici-types/mock-errors.d.ts","./node_modules/undici-types/proxy-agent.d.ts","./node_modules/undici-types/env-http-proxy-agent.d.ts","./node_modules/undici-types/retry-handler.d.ts","./node_modules/undici-types/retry-agent.d.ts","./node_modules/undici-types/api.d.ts","./node_modules/undici-types/cache-interceptor.d.ts","./node_modules/undici-types/interceptors.d.ts","./node_modules/undici-types/util.d.ts","./node_modules/undici-types/cookies.d.ts","./node_modules/undici-types/patch.d.ts","./node_modules/undici-types/websocket.d.ts","./node_modules/undici-types/eventsource.d.ts","./node_modules/undici-types/diagnostics-channel.d.ts","./node_modules/undici-types/content-type.d.ts","./node_modules/undici-types/cache.d.ts","./node_modules/undici-types/index.d.ts","./node_modules/@types/node/web-globals/fetch.d.ts","./node_modules/@types/node/web-globals/navigator.d.ts","./node_modules/@types/node/web-globals/storage.d.ts","./node_modules/@types/node/web-globals/streams.d.ts","./node_modules/@types/node/assert.d.ts","./node_modules/@types/node/assert/strict.d.ts","./node_modules/@types/node/async_hooks.d.ts","./node_modules/@types/node/buffer.d.ts","./node_modules/@types/node/child_process.d.ts","./node_modules/@types/node/cluster.d.ts","./node_modules/@types/node/console.d.ts","./node_modules/@types/node/constants.d.ts","./node_modules/@types/node/crypto.d.ts","./node_modules/@types/node/dgram.d.ts","./node_modules/@types/node/diagnostics_channel.d.ts","./node_modules/@types/node/dns.d.ts","./node_modules/@types/node/dns/promises.d.ts","./node_modules/@types/node/domain.d.ts","./node_modules/@types/node/events.d.ts","./node_modules/@types/node/fs.d.ts","./node_modules/@types/node/fs/promises.d.ts","./node_modules/@types/node/http.d.ts","./node_modules/@types/node/http2.d.ts","./node_modules/@types/node/https.d.ts","./node_modules/@types/node/inspector.d.ts","./node_modules/@types/node/inspector.generated.d.ts","./node_modules/@types/node/module.d.ts","./node_modules/@types/node/net.d.ts","./node_modules/@types/node/os.d.ts","./node_modules/@types/node/path.d.ts","./node_modules/@types/node/perf_hooks.d.ts","./node_modules/@types/node/process.d.ts","./node_modules/@types/node/punycode.d.ts","./node_modules/@types/node/querystring.d.ts","./node_modules/@types/node/readline.d.ts","./node_modules/@types/node/readline/promises.d.ts","./node_modules/@types/node/repl.d.ts","./node_modules/@types/node/sea.d.ts","./node_modules/@types/node/sqlite.d.ts","./node_modules/@types/node/stream.d.ts","./node_modules/@types/node/stream/promises.d.ts","./node_modules/@types/node/stream/consumers.d.ts","./node_modules/@types/node/stream/web.d.ts","./node_modules/@types/node/string_decoder.d.ts","./node_modules/@types/node/test.d.ts","./node_modules/@types/node/timers.d.ts","./node_modules/@types/node/timers/promises.d.ts","./node_modules/@types/node/tls.d.ts","./node_modules/@types/node/trace_events.d.ts","./node_modules/@types/node/tty.d.ts","./node_modules/@types/node/url.d.ts","./node_modules/@types/node/util.d.ts","./node_modules/@types/node/v8.d.ts","./node_modules/@types/node/vm.d.ts","./node_modules/@types/node/wasi.d.ts","./node_modules/@types/node/worker_threads.d.ts","./node_modules/@types/node/zlib.d.ts","./node_modules/@types/node/index.d.ts","./node_modules/@types/send/index.d.ts","./node_modules/@types/qs/index.d.ts","./node_modules/@types/range-parser/index.d.ts","./node_modules/@types/express-serve-static-core/index.d.ts","./node_modules/@types/http-errors/index.d.ts","./node_modules/@types/serve-static/index.d.ts","./graduation-project-main/node_modules/@types/connect/index.d.ts","./graduation-project-main/node_modules/@types/body-parser/index.d.ts","./graduation-project-main/node_modules/@types/send/index.d.ts","./graduation-project-main/node_modules/@types/qs/index.d.ts","./graduation-project-main/node_modules/@types/range-parser/index.d.ts","./graduation-project-main/node_modules/@types/express-serve-static-core/index.d.ts","./graduation-project-main/node_modules/@types/http-errors/index.d.ts","./graduation-project-main/node_modules/@types/mime/index.d.ts","./graduation-project-main/node_modules/@types/serve-static/node_modules/@types/send/index.d.ts","./graduation-project-main/node_modules/@types/serve-static/index.d.ts","./graduation-project-main/node_modules/@types/express/index.d.ts","./graduation-project-main/node_modules/dotenv/lib/main.d.ts","./graduation-project-main/node_modules/undici-types/header.d.ts","./graduation-project-main/node_modules/undici-types/readable.d.ts","./graduation-project-main/node_modules/undici-types/file.d.ts","./graduation-project-main/node_modules/undici-types/fetch.d.ts","./graduation-project-main/node_modules/undici-types/formdata.d.ts","./graduation-project-main/node_modules/undici-types/connector.d.ts","./graduation-project-main/node_modules/undici-types/client.d.ts","./graduation-project-main/node_modules/undici-types/errors.d.ts","./graduation-project-main/node_modules/undici-types/dispatcher.d.ts","./graduation-project-main/node_modules/undici-types/global-dispatcher.d.ts","./graduation-project-main/node_modules/undici-types/global-origin.d.ts","./graduation-project-main/node_modules/undici-types/pool-stats.d.ts","./graduation-project-main/node_modules/undici-types/pool.d.ts","./graduation-project-main/node_modules/undici-types/handlers.d.ts","./graduation-project-main/node_modules/undici-types/balanced-pool.d.ts","./graduation-project-main/node_modules/undici-types/agent.d.ts","./graduation-project-main/node_modules/undici-types/mock-interceptor.d.ts","./graduation-project-main/node_modules/undici-types/mock-agent.d.ts","./graduation-project-main/node_modules/undici-types/mock-client.d.ts","./graduation-project-main/node_modules/undici-types/mock-pool.d.ts","./graduation-project-main/node_modules/undici-types/mock-errors.d.ts","./graduation-project-main/node_modules/undici-types/proxy-agent.d.ts","./graduation-project-main/node_modules/undici-types/env-http-proxy-agent.d.ts","./graduation-project-main/node_modules/undici-types/retry-handler.d.ts","./graduation-project-main/node_modules/undici-types/retry-agent.d.ts","./graduation-project-main/node_modules/undici-types/api.d.ts","./graduation-project-main/node_modules/undici-types/interceptors.d.ts","./graduation-project-main/node_modules/undici-types/util.d.ts","./graduation-project-main/node_modules/undici-types/cookies.d.ts","./graduation-project-main/node_modules/undici-types/patch.d.ts","./graduation-project-main/node_modules/undici-types/websocket.d.ts","./graduation-project-main/node_modules/undici-types/eventsource.d.ts","./graduation-project-main/node_modules/undici-types/filereader.d.ts","./graduation-project-main/node_modules/undici-types/diagnostics-channel.d.ts","./graduation-project-main/node_modules/undici-types/content-type.d.ts","./graduation-project-main/node_modules/undici-types/cache.d.ts","./graduation-project-main/node_modules/undici-types/index.d.ts","./graduation-project-main/node_modules/gaxios/build/cjs/src/common.d.ts","./graduation-project-main/node_modules/gaxios/build/cjs/src/interceptor.d.ts","./graduation-project-main/node_modules/gaxios/build/cjs/src/gaxios.d.ts","./graduation-project-main/node_modules/gaxios/build/cjs/src/index.d.ts","./graduation-project-main/node_modules/google-auth-library/build/src/auth/credentials.d.ts","./graduation-project-main/node_modules/google-auth-library/build/src/crypto/shared.d.ts","./graduation-project-main/node_modules/google-auth-library/build/src/crypto/crypto.d.ts","./graduation-project-main/node_modules/google-auth-library/build/src/util.d.ts","./graduation-project-main/node_modules/google-logging-utils/build/src/logging-utils.d.ts","./graduation-project-main/node_modules/google-logging-utils/build/src/index.d.ts","./graduation-project-main/node_modules/google-auth-library/build/src/auth/authclient.d.ts","./graduation-project-main/node_modules/google-auth-library/build/src/auth/loginticket.d.ts","./graduation-project-main/node_modules/google-auth-library/build/src/auth/oauth2client.d.ts","./graduation-project-main/node_modules/google-auth-library/build/src/auth/idtokenclient.d.ts","./graduation-project-main/node_modules/google-auth-library/build/src/auth/envdetect.d.ts","./graduation-project-main/node_modules/google-auth-library/build/src/gtoken/tokenoptions.d.ts","./graduation-project-main/node_modules/google-auth-library/build/src/gtoken/gettoken.d.ts","./graduation-project-main/node_modules/google-auth-library/build/src/gtoken/googletoken.d.ts","./graduation-project-main/node_modules/google-auth-library/build/src/auth/jwtclient.d.ts","./graduation-project-main/node_modules/google-auth-library/build/src/auth/refreshclient.d.ts","./graduation-project-main/node_modules/google-auth-library/build/src/auth/impersonated.d.ts","./graduation-project-main/node_modules/google-auth-library/build/src/auth/oauth2common.d.ts","./graduation-project-main/node_modules/google-auth-library/build/src/auth/stscredentials.d.ts","./graduation-project-main/node_modules/google-auth-library/build/src/auth/baseexternalclient.d.ts","./graduation-project-main/node_modules/google-auth-library/build/src/auth/identitypoolclient.d.ts","./graduation-project-main/node_modules/google-auth-library/build/src/auth/awsrequestsigner.d.ts","./graduation-project-main/node_modules/google-auth-library/build/src/auth/awsclient.d.ts","./graduation-project-main/node_modules/google-auth-library/build/src/auth/executable-response.d.ts","./graduation-project-main/node_modules/google-auth-library/build/src/auth/pluggable-auth-handler.d.ts","./graduation-project-main/node_modules/google-auth-library/build/src/auth/pluggable-auth-client.d.ts","./graduation-project-main/node_modules/google-auth-library/build/src/auth/externalclient.d.ts","./graduation-project-main/node_modules/google-auth-library/build/src/auth/externalaccountauthorizeduserclient.d.ts","./graduation-project-main/node_modules/google-auth-library/build/src/auth/gdchclient.d.ts","./graduation-project-main/node_modules/google-auth-library/build/src/auth/googleauth.d.ts","./graduation-project-main/node_modules/google-auth-library/node_modules/gcp-metadata/build/src/gcp-residency.d.ts","./graduation-project-main/node_modules/google-auth-library/node_modules/gcp-metadata/build/src/index.d.ts","./graduation-project-main/node_modules/google-auth-library/build/src/auth/computeclient.d.ts","./graduation-project-main/node_modules/google-auth-library/build/src/auth/iam.d.ts","./graduation-project-main/node_modules/google-auth-library/build/src/auth/jwtaccess.d.ts","./graduation-project-main/node_modules/google-auth-library/build/src/auth/downscopedclient.d.ts","./graduation-project-main/node_modules/google-auth-library/build/src/auth/passthrough.d.ts","./graduation-project-main/node_modules/google-auth-library/build/src/index.d.ts","./graduation-project-main/node_modules/formdata-polyfill/esm.min.d.ts","./graduation-project-main/node_modules/fetch-blob/file.d.ts","./graduation-project-main/node_modules/fetch-blob/index.d.ts","./graduation-project-main/node_modules/fetch-blob/from.d.ts","./graduation-project-main/node_modules/node-fetch/@types/index.d.ts","./graduation-project-main/node_modules/@google/genai/dist/genai.d.ts","./graduation-project-main/node_modules/bcryptjs/umd/types.d.ts","./graduation-project-main/node_modules/bcryptjs/umd/index.d.ts","./node_modules/@types/cors/index.d.ts","./graduation-project-main/src/types.ts","./graduation-project-main/models/user.ts","./graduation-project-main/models/medicalscan.ts","./graduation-project-main/models/voicecall.ts","./graduation-project-main/models/conversation.ts","./graduation-project-main/node_modules/@types/estree/index.d.ts","./graduation-project-main/node_modules/rollup/dist/rollup.d.ts","./graduation-project-main/node_modules/vite/types/hmrpayload.d.ts","./graduation-project-main/node_modules/vite/types/customevent.d.ts","./graduation-project-main/node_modules/vite/types/hot.d.ts","./graduation-project-main/node_modules/vite/dist/node/modulerunnertransport.d-dj_me5sf.d.ts","./graduation-project-main/node_modules/vite/dist/node/module-runner.d.ts","./graduation-project-main/node_modules/esbuild/lib/main.d.ts","./graduation-project-main/node_modules/source-map-js/source-map.d.ts","./graduation-project-main/node_modules/postcss/lib/previous-map.d.ts","./graduation-project-main/node_modules/postcss/lib/input.d.ts","./graduation-project-main/node_modules/postcss/lib/css-syntax-error.d.ts","./graduation-project-main/node_modules/postcss/lib/declaration.d.ts","./graduation-project-main/node_modules/postcss/lib/root.d.ts","./graduation-project-main/node_modules/postcss/lib/warning.d.ts","./graduation-project-main/node_modules/postcss/lib/lazy-result.d.ts","./graduation-project-main/node_modules/postcss/lib/no-work-result.d.ts","./graduation-project-main/node_modules/postcss/lib/processor.d.ts","./graduation-project-main/node_modules/postcss/lib/result.d.ts","./graduation-project-main/node_modules/postcss/lib/document.d.ts","./graduation-project-main/node_modules/postcss/lib/rule.d.ts","./graduation-project-main/node_modules/postcss/lib/node.d.ts","./graduation-project-main/node_modules/postcss/lib/comment.d.ts","./graduation-project-main/node_modules/postcss/lib/container.d.ts","./graduation-project-main/node_modules/postcss/lib/at-rule.d.ts","./graduation-project-main/node_modules/postcss/lib/list.d.ts","./graduation-project-main/node_modules/postcss/lib/postcss.d.ts","./graduation-project-main/node_modules/lightningcss/node/ast.d.ts","./graduation-project-main/node_modules/lightningcss/node/targets.d.ts","./graduation-project-main/node_modules/lightningcss/node/index.d.ts","./graduation-project-main/node_modules/vite/types/internal/lightningcssoptions.d.ts","./graduation-project-main/node_modules/vite/types/internal/csspreprocessoroptions.d.ts","./graduation-project-main/node_modules/vite/types/importglob.d.ts","./graduation-project-main/node_modules/vite/types/metadata.d.ts","./graduation-project-main/node_modules/vite/dist/node/index.d.ts","./graduation-project-main/server.ts","./graduation-project-main/vite.config.ts","./node_modules/@google/generative-ai/dist/generative-ai.d.ts","./src/app/api/chat/route.ts","./graduation-project-main/node_modules/@types/react/global.d.ts","./graduation-project-main/node_modules/csstype/index.d.ts","./graduation-project-main/node_modules/@types/react/index.d.ts","./graduation-project-main/node_modules/lucide-react/dist/lucide-react.d.ts","./graduation-project-main/node_modules/zod/v4/core/json-schema.d.cts","./graduation-project-main/node_modules/zod/v4/core/standard-schema.d.cts","./graduation-project-main/node_modules/zod/v4/core/registries.d.cts","./graduation-project-main/node_modules/zod/v4/core/to-json-schema.d.cts","./graduation-project-main/node_modules/zod/v4/core/util.d.cts","./graduation-project-main/node_modules/zod/v4/core/versions.d.cts","./graduation-project-main/node_modules/zod/v4/core/schemas.d.cts","./graduation-project-main/node_modules/zod/v4/core/checks.d.cts","./graduation-project-main/node_modules/zod/v4/core/errors.d.cts","./graduation-project-main/node_modules/zod/v4/core/core.d.cts","./graduation-project-main/node_modules/zod/v4/core/parse.d.cts","./graduation-project-main/node_modules/zod/v4/core/regexes.d.cts","./graduation-project-main/node_modules/zod/v4/locales/ar.d.cts","./graduation-project-main/node_modules/zod/v4/locales/az.d.cts","./graduation-project-main/node_modules/zod/v4/locales/be.d.cts","./graduation-project-main/node_modules/zod/v4/locales/bg.d.cts","./graduation-project-main/node_modules/zod/v4/locales/ca.d.cts","./graduation-project-main/node_modules/zod/v4/locales/cs.d.cts","./graduation-project-main/node_modules/zod/v4/locales/da.d.cts","./graduation-project-main/node_modules/zod/v4/locales/de.d.cts","./graduation-project-main/node_modules/zod/v4/locales/el.d.cts","./graduation-project-main/node_modules/zod/v4/locales/en.d.cts","./graduation-project-main/node_modules/zod/v4/locales/eo.d.cts","./graduation-project-main/node_modules/zod/v4/locales/es.d.cts","./graduation-project-main/node_modules/zod/v4/locales/fa.d.cts","./graduation-project-main/node_modules/zod/v4/locales/fi.d.cts","./graduation-project-main/node_modules/zod/v4/locales/fr.d.cts","./graduation-project-main/node_modules/zod/v4/locales/fr-ca.d.cts","./graduation-project-main/node_modules/zod/v4/locales/he.d.cts","./graduation-project-main/node_modules/zod/v4/locales/hr.d.cts","./graduation-project-main/node_modules/zod/v4/locales/hu.d.cts","./graduation-project-main/node_modules/zod/v4/locales/hy.d.cts","./graduation-project-main/node_modules/zod/v4/locales/id.d.cts","./graduation-project-main/node_modules/zod/v4/locales/is.d.cts","./graduation-project-main/node_modules/zod/v4/locales/it.d.cts","./graduation-project-main/node_modules/zod/v4/locales/ja.d.cts","./graduation-project-main/node_modules/zod/v4/locales/ka.d.cts","./graduation-project-main/node_modules/zod/v4/locales/kh.d.cts","./graduation-project-main/node_modules/zod/v4/locales/km.d.cts","./graduation-project-main/node_modules/zod/v4/locales/ko.d.cts","./graduation-project-main/node_modules/zod/v4/locales/lt.d.cts","./graduation-project-main/node_modules/zod/v4/locales/mk.d.cts","./graduation-project-main/node_modules/zod/v4/locales/ms.d.cts","./graduation-project-main/node_modules/zod/v4/locales/nl.d.cts","./graduation-project-main/node_modules/zod/v4/locales/no.d.cts","./graduation-project-main/node_modules/zod/v4/locales/ota.d.cts","./graduation-project-main/node_modules/zod/v4/locales/ps.d.cts","./graduation-project-main/node_modules/zod/v4/locales/pl.d.cts","./graduation-project-main/node_modules/zod/v4/locales/pt.d.cts","./graduation-project-main/node_modules/zod/v4/locales/ro.d.cts","./graduation-project-main/node_modules/zod/v4/locales/ru.d.cts","./graduation-project-main/node_modules/zod/v4/locales/sl.d.cts","./graduation-project-main/node_modules/zod/v4/locales/sv.d.cts","./graduation-project-main/node_modules/zod/v4/locales/ta.d.cts","./graduation-project-main/node_modules/zod/v4/locales/th.d.cts","./graduation-project-main/node_modules/zod/v4/locales/tr.d.cts","./graduation-project-main/node_modules/zod/v4/locales/ua.d.cts","./graduation-project-main/node_modules/zod/v4/locales/uk.d.cts","./graduation-project-main/node_modules/zod/v4/locales/ur.d.cts","./graduation-project-main/node_modules/zod/v4/locales/uz.d.cts","./graduation-project-main/node_modules/zod/v4/locales/vi.d.cts","./graduation-project-main/node_modules/zod/v4/locales/zh-cn.d.cts","./graduation-project-main/node_modules/zod/v4/locales/zh-tw.d.cts","./graduation-project-main/node_modules/zod/v4/locales/yo.d.cts","./graduation-project-main/node_modules/zod/v4/locales/index.d.cts","./graduation-project-main/node_modules/zod/v4/core/doc.d.cts","./graduation-project-main/node_modules/zod/v4/core/api.d.cts","./graduation-project-main/node_modules/zod/v4/core/json-schema-processors.d.cts","./graduation-project-main/node_modules/zod/v4/core/json-schema-generator.d.cts","./graduation-project-main/node_modules/zod/v4/core/index.d.cts","./graduation-project-main/node_modules/zod/v4/classic/errors.d.cts","./graduation-project-main/node_modules/zod/v4/classic/parse.d.cts","./graduation-project-main/node_modules/zod/v4/classic/schemas.d.cts","./graduation-project-main/node_modules/zod/v4/classic/checks.d.cts","./graduation-project-main/node_modules/zod/v4/classic/compat.d.cts","./graduation-project-main/node_modules/zod/v4/classic/from-json-schema.d.cts","./graduation-project-main/node_modules/zod/v4/classic/iso.d.cts","./graduation-project-main/node_modules/zod/v4/classic/coerce.d.cts","./graduation-project-main/node_modules/zod/v4/classic/external.d.cts","./graduation-project-main/node_modules/zod/index.d.cts","./graduation-project-main/src/components/auth.tsx","./graduation-project-main/src/components/voicecallmodal.tsx","./graduation-project-main/src/components/chatwidget.tsx","./graduation-project-main/node_modules/@types/d3-time/index.d.ts","./graduation-project-main/node_modules/@types/d3-scale/index.d.ts","./graduation-project-main/node_modules/victory-vendor/d3-scale.d.ts","./graduation-project-main/node_modules/recharts/types/shape/dot.d.ts","./graduation-project-main/node_modules/recharts/types/component/text.d.ts","./graduation-project-main/node_modules/recharts/types/zindex/zindexlayer.d.ts","./graduation-project-main/node_modules/recharts/types/cartesian/getcartesianposition.d.ts","./graduation-project-main/node_modules/recharts/types/component/label.d.ts","./graduation-project-main/node_modules/recharts/types/cartesian/cartesianaxis.d.ts","./graduation-project-main/node_modules/recharts/types/util/scale/customscaledefinition.d.ts","./graduation-project-main/node_modules/redux/dist/redux.d.ts","./graduation-project-main/node_modules/@reduxjs/toolkit/node_modules/immer/dist/immer.d.ts","./graduation-project-main/node_modules/reselect/dist/reselect.d.ts","./graduation-project-main/node_modules/redux-thunk/dist/redux-thunk.d.ts","./graduation-project-main/node_modules/@reduxjs/toolkit/dist/uncheckedindexed.ts","./graduation-project-main/node_modules/@reduxjs/toolkit/dist/index.d.ts","./graduation-project-main/node_modules/recharts/types/state/cartesianaxisslice.d.ts","./graduation-project-main/node_modules/recharts/types/synchronisation/types.d.ts","./graduation-project-main/node_modules/recharts/types/chart/types.d.ts","./graduation-project-main/node_modules/recharts/types/component/defaulttooltipcontent.d.ts","./graduation-project-main/node_modules/recharts/types/context/brushupdatecontext.d.ts","./graduation-project-main/node_modules/recharts/types/state/chartdataslice.d.ts","./graduation-project-main/node_modules/recharts/types/state/types/linesettings.d.ts","./graduation-project-main/node_modules/recharts/types/state/types/scattersettings.d.ts","./graduation-project-main/node_modules/@types/d3-path/index.d.ts","./graduation-project-main/node_modules/@types/d3-shape/index.d.ts","./graduation-project-main/node_modules/victory-vendor/d3-shape.d.ts","./graduation-project-main/node_modules/recharts/types/shape/curve.d.ts","./graduation-project-main/node_modules/recharts/types/component/labellist.d.ts","./graduation-project-main/node_modules/recharts/types/component/defaultlegendcontent.d.ts","./graduation-project-main/node_modules/recharts/types/util/payload/getuniqpayload.d.ts","./graduation-project-main/node_modules/recharts/types/util/useelementoffset.d.ts","./graduation-project-main/node_modules/recharts/types/component/legend.d.ts","./graduation-project-main/node_modules/recharts/types/state/legendslice.d.ts","./graduation-project-main/node_modules/recharts/types/state/types/stackedgraphicalitem.d.ts","./graduation-project-main/node_modules/recharts/types/util/stacks/stacktypes.d.ts","./graduation-project-main/node_modules/recharts/types/util/scale/rechartsscale.d.ts","./graduation-project-main/node_modules/recharts/types/util/chartutils.d.ts","./graduation-project-main/node_modules/recharts/types/state/selectors/areaselectors.d.ts","./graduation-project-main/node_modules/recharts/types/cartesian/area.d.ts","./graduation-project-main/node_modules/recharts/types/state/types/areasettings.d.ts","./graduation-project-main/node_modules/recharts/types/animation/easing.d.ts","./graduation-project-main/node_modules/recharts/types/shape/rectangle.d.ts","./graduation-project-main/node_modules/recharts/types/cartesian/bar.d.ts","./graduation-project-main/node_modules/recharts/types/util/barutils.d.ts","./graduation-project-main/node_modules/recharts/types/state/types/barsettings.d.ts","./graduation-project-main/node_modules/recharts/types/state/types/radialbarsettings.d.ts","./graduation-project-main/node_modules/recharts/types/util/svgpropertiesnoevents.d.ts","./graduation-project-main/node_modules/recharts/types/util/useuniqueid.d.ts","./graduation-project-main/node_modules/recharts/types/state/types/piesettings.d.ts","./graduation-project-main/node_modules/recharts/types/state/types/radarsettings.d.ts","./graduation-project-main/node_modules/recharts/types/state/graphicalitemsslice.d.ts","./graduation-project-main/node_modules/recharts/types/state/tooltipslice.d.ts","./graduation-project-main/node_modules/recharts/types/state/optionsslice.d.ts","./graduation-project-main/node_modules/recharts/types/state/layoutslice.d.ts","./graduation-project-main/node_modules/immer/dist/immer.d.ts","./graduation-project-main/node_modules/recharts/types/util/ifoverflow.d.ts","./graduation-project-main/node_modules/recharts/types/util/resolvedefaultprops.d.ts","./graduation-project-main/node_modules/recharts/types/cartesian/referenceline.d.ts","./graduation-project-main/node_modules/recharts/types/state/referenceelementsslice.d.ts","./graduation-project-main/node_modules/recharts/types/state/brushslice.d.ts","./graduation-project-main/node_modules/recharts/types/state/rootpropsslice.d.ts","./graduation-project-main/node_modules/recharts/types/state/polaraxisslice.d.ts","./graduation-project-main/node_modules/recharts/types/state/polaroptionsslice.d.ts","./graduation-project-main/node_modules/recharts/types/cartesian/line.d.ts","./graduation-project-main/node_modules/recharts/types/util/constants.d.ts","./graduation-project-main/node_modules/recharts/types/util/scatterutils.d.ts","./graduation-project-main/node_modules/recharts/types/shape/symbols.d.ts","./graduation-project-main/node_modules/recharts/types/cartesian/scatter.d.ts","./graduation-project-main/node_modules/recharts/types/cartesian/errorbar.d.ts","./graduation-project-main/node_modules/recharts/types/state/errorbarslice.d.ts","./graduation-project-main/node_modules/recharts/types/state/zindexslice.d.ts","./graduation-project-main/node_modules/recharts/types/state/eventsettingsslice.d.ts","./graduation-project-main/node_modules/recharts/types/state/renderedticksslice.d.ts","./graduation-project-main/node_modules/recharts/types/state/store.d.ts","./graduation-project-main/node_modules/recharts/types/cartesian/getticks.d.ts","./graduation-project-main/node_modules/recharts/types/cartesian/cartesiangrid.d.ts","./graduation-project-main/node_modules/recharts/types/state/selectors/combiners/combinedisplayedstackeddata.d.ts","./graduation-project-main/node_modules/recharts/types/state/selectors/selecttooltipaxistype.d.ts","./graduation-project-main/node_modules/recharts/types/types.d.ts","./graduation-project-main/node_modules/recharts/types/hooks.d.ts","./graduation-project-main/node_modules/recharts/types/state/selectors/axisselectors.d.ts","./graduation-project-main/node_modules/recharts/types/component/dots.d.ts","./graduation-project-main/node_modules/recharts/types/util/typeddatakey.d.ts","./graduation-project-main/node_modules/recharts/types/util/types.d.ts","./graduation-project-main/node_modules/recharts/types/container/surface.d.ts","./graduation-project-main/node_modules/recharts/types/container/layer.d.ts","./graduation-project-main/node_modules/recharts/types/component/cursor.d.ts","./graduation-project-main/node_modules/recharts/types/component/tooltip.d.ts","./graduation-project-main/node_modules/recharts/types/component/responsivecontainer.d.ts","./graduation-project-main/node_modules/recharts/types/component/cell.d.ts","./graduation-project-main/node_modules/recharts/types/component/customized.d.ts","./graduation-project-main/node_modules/recharts/types/shape/sector.d.ts","./graduation-project-main/node_modules/recharts/types/shape/polygon.d.ts","./graduation-project-main/node_modules/recharts/types/shape/cross.d.ts","./graduation-project-main/node_modules/recharts/types/polar/polargrid.d.ts","./graduation-project-main/node_modules/recharts/types/polar/defaultpolarradiusaxisprops.d.ts","./graduation-project-main/node_modules/recharts/types/polar/polarradiusaxis.d.ts","./graduation-project-main/node_modules/recharts/types/polar/defaultpolarangleaxisprops.d.ts","./graduation-project-main/node_modules/recharts/types/polar/polarangleaxis.d.ts","./graduation-project-main/node_modules/recharts/types/context/tooltipcontext.d.ts","./graduation-project-main/node_modules/recharts/types/polar/pie.d.ts","./graduation-project-main/node_modules/recharts/types/polar/radar.d.ts","./graduation-project-main/node_modules/recharts/types/util/radialbarutils.d.ts","./graduation-project-main/node_modules/recharts/types/polar/radialbar.d.ts","./graduation-project-main/node_modules/recharts/types/cartesian/brush.d.ts","./graduation-project-main/node_modules/recharts/types/cartesian/referencedot.d.ts","./graduation-project-main/node_modules/recharts/types/util/excludeeventprops.d.ts","./graduation-project-main/node_modules/recharts/types/util/svgpropertiesandevents.d.ts","./graduation-project-main/node_modules/recharts/types/cartesian/referencearea.d.ts","./graduation-project-main/node_modules/recharts/types/cartesian/barstack.d.ts","./graduation-project-main/node_modules/recharts/types/cartesian/xaxis.d.ts","./graduation-project-main/node_modules/recharts/types/cartesian/yaxis.d.ts","./graduation-project-main/node_modules/recharts/types/cartesian/zaxis.d.ts","./graduation-project-main/node_modules/recharts/types/chart/linechart.d.ts","./graduation-project-main/node_modules/recharts/types/chart/barchart.d.ts","./graduation-project-main/node_modules/recharts/types/chart/piechart.d.ts","./graduation-project-main/node_modules/recharts/types/chart/treemap.d.ts","./graduation-project-main/node_modules/recharts/types/chart/sankey.d.ts","./graduation-project-main/node_modules/recharts/types/chart/radarchart.d.ts","./graduation-project-main/node_modules/recharts/types/chart/scatterchart.d.ts","./graduation-project-main/node_modules/recharts/types/chart/areachart.d.ts","./graduation-project-main/node_modules/recharts/types/chart/radialbarchart.d.ts","./graduation-project-main/node_modules/recharts/types/chart/composedchart.d.ts","./graduation-project-main/node_modules/recharts/types/chart/sunburstchart.d.ts","./graduation-project-main/node_modules/recharts/types/shape/trapezoid.d.ts","./graduation-project-main/node_modules/recharts/types/cartesian/funnel.d.ts","./graduation-project-main/node_modules/recharts/types/chart/funnelchart.d.ts","./graduation-project-main/node_modules/recharts/types/util/global.d.ts","./graduation-project-main/node_modules/recharts/types/zindex/defaultzindexes.d.ts","./graduation-project-main/node_modules/decimal.js-light/decimal.d.ts","./graduation-project-main/node_modules/recharts/types/util/scale/getnicetickvalues.d.ts","./graduation-project-main/node_modules/recharts/types/context/chartlayoutcontext.d.ts","./graduation-project-main/node_modules/recharts/types/util/getrelativecoordinate.d.ts","./graduation-project-main/node_modules/recharts/types/util/createcartesiancharts.d.ts","./graduation-project-main/node_modules/recharts/types/util/createpolarcharts.d.ts","./graduation-project-main/node_modules/recharts/types/index.d.ts","./graduation-project-main/src/components/doctordashboard.tsx","./graduation-project-main/src/components/medicalchatbotpanel.tsx","./graduation-project-main/src/components/patientview.tsx","./graduation-project-main/src/components/adminpanel.tsx","./graduation-project-main/src/app.tsx","./graduation-project-main/node_modules/@types/react-dom/client.d.ts","./graduation-project-main/src/main.tsx"],"fileIdsList":[[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,331],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,166,174,191,192,209,224,279,321,326],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,472,473,474,475,476],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,188,191,192,224,231],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,188,191,192,224],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,462],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,486],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,185,188,191,192,224,225,226,227],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,226,228,230,232,236,240],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,377],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,375,376],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,186,191,192,206],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,188,191,192,224,229,239],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,186,191,192,206,224,238],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,328],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,217,224],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,323,324],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,188,191,192,206,279],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,188,191,192,280,281],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,280,281,282],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,280],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,185,191,192,283,284,287,289],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,287,303,305],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,283],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,283,284,287,290,301,302],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,283,292],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,283,284,290],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,283,284,290,303],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,303,304,306,309],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,206,283,284,290,293,294,298,299,300,303,310,311,312,321],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,287,303],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,292],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,290,292,293,313],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,206,284],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,206,284,292,293,297],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,200,283,284,286,290,291],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,283,290],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,303,308],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,307],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,206,284,292],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,283,290,301],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,285],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,295],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,295,296],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,283,284,290,291,292,293,294,297,298,299,300,303,304,305,306,309,310,311,312,313,315,316,317,318,319,320,321],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,314],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,288],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,185,191,192],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,363,364],[83,85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,182,185,191,192,194,195,206,214],[84,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,119,174,191,192],[84,85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,119,174,191,192],[85,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192],[84,85,86,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,119,174,191,192],[84,85,86,87,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,119,174,185,191,192],[85,86,87,88,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,206],[84,85,86,87,88,89,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,119,174,191,192],[84,85,86,87,88,89,90,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,119,174,191,192],[85,86,87,88,89,90,91,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192],[84,85,86,87,88,89,90,91,92,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,119,174,191,192],[84,85,86,87,88,89,90,91,92,93,94,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,119,174,185,191,192],[84,85,86,87,88,89,90,91,92,93,95,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,119,174,191,192],[84,85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,111,112,113,114,115,119,174,191,192],[84,85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,112,113,114,115,119,174,191,192],[85,86,87,88,89,90,91,92,93,94,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192],[84,85,86,87,88,89,90,91,92,93,95,96,97,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,119,174,191,192],[85,86,87,88,89,90,91,92,93,95,96,98,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,206],[85,86,87,88,89,90,91,92,93,95,96,98,99,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192],[84,85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,103,104,105,106,107,108,109,110,111,112,113,114,115,119,174,191,192],[84,85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,104,105,106,107,108,109,110,111,112,113,114,115,119,174,191,192],[83,85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,105,106,107,108,109,110,111,112,113,115,119,174,191,192],[84,85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,106,107,108,109,110,111,112,113,114,115,119,174,191,192],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,115,119,174,191,192],[84,85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,107,108,109,110,111,112,113,114,115,119,174,191,192],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,108,109,110,111,112,113,115,119,174,191,192],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,109,110,111,112,113,115,119,174,191,192],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,113,115,119,174,191,192],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,188,191,192,224,322,325],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,359],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,357,359],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,348,356,357,358,360,362],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,346],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,349,354,359,362],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,345,362],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,349,350,353,354,355,362],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,349,350,351,353,354,362],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,346,347,348,349,350,354,355,356,358,359,360,362],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,344,346,347,348,349,350,351,353,354,355,356,357,358,359,360,361],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,344,362],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,349,351,352,354,355,362],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,353,362],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,354,355,359,362],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,347,357],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,377,467,478,483,489,490,497,499,500,502,543,546],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,377,467,478,483,488,490,499,503,504,506,507,543,546],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,377,499,504,548],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,377,482,546],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,377,466,467,469,478,546],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,377,467,478,499,537,546],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,377,467,505,526,530,546],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,377,490,513,514,546,587],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,466,546],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,478,546],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,377,467,478,483,489,490,543,546],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,377,467,469,504,518,570],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,377,465,467,469,518],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,377,467,469,498,518,519,546],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,377,467,478,481,485,489,490,514,528,529,543,546],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,377,471,478,546],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,377,471,478,543,546],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,377,546],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,377,504,514,546],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,377,466,514,546],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,377,514,546],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,377,479],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,377,467,514,546],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,377,465,467,546],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,377,466,467,468,546],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,377,466,467,469,546,598],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,377,491,492,493],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,377,478,480,481,492,514,546,549],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,536,546],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,478,479,498,541,543,546],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,465,466,467,469,470,471,478,479,481,489,490,491,494,498,501,504,505,514,518,520,526,528,529,530,531,538,541,542,543,546,547,548,550,551,552,553,554,555,556,557,559,561,563,564,565,566,567,568,571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,593,594,595,596,597],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,377,467,483,490,509,511,546,562],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,377,467,471,478,519,546,560],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,377,467,478],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,377,467,471,478,519,546,558],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,377,467,490,498,510,519,546],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,377,467,478,483,488,490,499,543,546,554,562,565],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,377,488,546],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,377,503,546],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,472,477,546],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,470,471,472,477,543,546],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,472,477,482],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,472,477,513,531,546],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,472,477,478,483,484,485,502,507,508,511,512,546],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,472,477,491,494,546],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,472,477,514,546],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,472,477,478],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,472,477],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,472,477,478,517,518,520],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,472,477,478,517,546],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,472,477,479,501,546],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,497,513,536,546],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,478,483,496,497,498,513,521,524,532,536,538,539,540,542,546],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,478,483,496,497],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,536],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,477,478,483,495,513,514,515,516,521,522,523,524,525,532,533,534,535],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,472,477,478,480,481,513,546],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,483,496,501,513,546],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,496,506,513],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,483,513,546],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,377,481,509,510,513,546],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,513],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,496,513],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,481,483,513,546],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,499,513,546],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,514,546],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,377,504,505,546],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,481,488,495,497,498,514,543,546],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,377,501,505,526,530,546,573,574,575,588],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,377,546,559,561,563,564,566],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,546],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,377,566],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,478,546,592],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,471,546],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,377,513,527,530,546],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,488,496,499,513],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,377,509,569],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,377,464,465,466,469,470,471,478,479,480,483,501,509,543,544,545,598],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,472],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,336,337],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,217,251,255],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,206,217,251],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,246],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,214,217,248,251],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,194,214],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,224],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,224,246],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,194,217,248,251],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,185,191,192,206,217,243,244,247,250],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,251,258],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,243,249],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,251,272,273],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,209,217,224,247,251],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,224,272],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,224,245,246],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,251],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,245,246,247,248,249,250,251,252,253,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270,271,273,274,275,276,277,278],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,251,266],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,251,258,259],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,249,251,259,260],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,250],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,243,246,251],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,251,255,259,260],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,255],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,217,249,251,254],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,243,248,251,258],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,206],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,222,224,246,251,272],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,463],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,487],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,185,186,188,189,190,191,192,194,206,214,217,223,224,337,338,339,341,342,343,362,366,367,368,369,370],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,338,339,340,341],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,338],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,339],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,365],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,337,370],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,457],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,448],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,448,451],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,383,443,446,448,449,450,451,452,453,454,455,456],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,379,381,451],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,448,449],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,380,448,450],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,381,383,385,386,387,388],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,383,385,387,388],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,383,385,387],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,380,383,385,386,388],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,379,381,382,383,384,385,386,387,388,389,390,443,444,445,446,447],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,379,381,382,385],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,381,382,385],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,385,388],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,379,380,382,383,384,386,387,388],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,379,380,381,385,448],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,385,386,387,388],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,387],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,391,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420,421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440,441,442],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,116,119,174,191,192,196,217,241,242,327,329,330,331,332,333,334,335,370],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,331,377,378,459,599,601,602],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,331,377,378],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,331,377,378,458],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,331,377,378,460,461,598],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,331,377,378,600],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,377,603,604],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,196,370],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,171,172,174,191,192],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,173,174,191,192],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,174,191,192],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,179,191,192,209],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,175,180,185,191,192,194,206,217],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,175,176,185,191,192,194],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,177,191,192,218],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,178,179,186,191,192,195],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,179,191,192,206,214],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,180,182,185,191,192,194],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,173,174,181,191,192],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,182,183,191,192],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,184,185,191,192],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,173,174,185,191,192],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,185,186,187,191,192,206,217],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,185,186,187,191,192,201,206,209],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,166,174,182,185,188,191,192,194,206,217],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,185,186,188,189,191,192,194,206,214,217],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,188,190,191,192,206,214,217],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,117,118,119,120,121,122,123,124,167,168,169,170,171,172,173,174,175,176,177,178,179,180,181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220,221,222,223],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,193,217],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,182,185,191,192,194,206],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,195],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,196],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,173,174,191,192,197],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,171,172,173,174,175,176,177,178,179,180,181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220,221,222,223],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,199],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,200],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,185,191,192,201,202],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,201,203,218,220],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,186,191,192],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,185,191,192,206,207,209],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,208,209],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,206,207],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,209],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,210],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,171,174,191,192,206,211,217],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,185,191,192,212,213],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,212,213],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,179,191,192,194,206,214],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,215],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,194,216],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,188,191,192,200,217],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,179,191,192,218],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,206,219],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,193,220],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,221],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,179,191,192],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,166,174,191,192],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,222],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,166,174,185,187,191,192,197,206,209,217,219,220,222],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,206,223],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,186,191,192,206,224],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,188,191,192,224,229],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,131,134,137,138,174,191,192,217],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,134,174,191,192,206,217],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,134,138,174,191,192,217],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,128,174,191,192],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,132,174,191,192],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,130,131,134,174,191,192,217],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,128,174,191,192,224],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,130,134,174,191,192,194,217],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,125,126,127,129,133,174,185,191,192,206,217],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,134,143,151,174,191,192],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,126,132,174,191,192],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,134,160,161,174,191,192],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,126,129,134,174,191,192,209,217,224],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,134,174,191,192],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,130,134,174,191,192,217],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,125,174,191,192],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,128,129,130,132,133,134,135,136,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,161,162,163,164,165,174,191,192],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,134,153,156,174,182,191,192],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,134,143,144,145,174,191,192],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,132,134,144,146,174,191,192],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,133,174,191,192],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,126,128,134,174,191,192],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,134,138,144,146,174,191,192],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,138,174,191,192],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,132,134,137,174,191,192,217],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,126,130,134,143,174,191,192],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,134,153,174,191,192],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,146,174,191,192],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,128,134,160,174,191,192,209,222,224],[85,86,87,88,89,90,91,92,93,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,115,119,174,191,192,373]],"fileInfos":[{"version":"c430d44666289dae81f30fa7b2edebf186ecc91a2d4c71266ea6ae76388792e1","affectsGlobalScope":true,"impliedFormat":1},{"version":"45b7ab580deca34ae9729e97c13cfd999df04416a79116c3bfb483804f85ded4","impliedFormat":1},{"version":"3facaf05f0c5fc569c5649dd359892c98a85557e3e0c847964caeb67076f4d75","impliedFormat":1},{"version":"e44bb8bbac7f10ecc786703fe0a6a4b952189f908707980ba8f3c8975a760962","impliedFormat":1},{"version":"5e1c4c362065a6b95ff952c0eab010f04dcd2c3494e813b493ecfd4fcb9fc0d8","impliedFormat":1},{"version":"68d73b4a11549f9c0b7d352d10e91e5dca8faa3322bfb77b661839c42b1ddec7","impliedFormat":1},{"version":"5efce4fc3c29ea84e8928f97adec086e3dc876365e0982cc8479a07954a3efd4","impliedFormat":1},{"version":"feecb1be483ed332fad555aff858affd90a48ab19ba7272ee084704eb7167569","impliedFormat":1},{"version":"ee7bad0c15b58988daa84371e0b89d313b762ab83cb5b31b8a2d1162e8eb41c2","impliedFormat":1},{"version":"27bdc30a0e32783366a5abeda841bc22757c1797de8681bbe81fbc735eeb1c10","impliedFormat":1},{"version":"8fd575e12870e9944c7e1d62e1f5a73fcf23dd8d3a321f2a2c74c20d022283fe","impliedFormat":1},{"version":"2ab096661c711e4a81cc464fa1e6feb929a54f5340b46b0a07ac6bbf857471f0","impliedFormat":1},{"version":"080941d9f9ff9307f7e27a83bcd888b7c8270716c39af943532438932ec1d0b9","affectsGlobalScope":true,"impliedFormat":1},{"version":"2e80ee7a49e8ac312cc11b77f1475804bee36b3b2bc896bead8b6e1266befb43","affectsGlobalScope":true,"impliedFormat":1},{"version":"c57796738e7f83dbc4b8e65132f11a377649c00dd3eee333f672b8f0a6bea671","affectsGlobalScope":true,"impliedFormat":1},{"version":"dc2df20b1bcdc8c2d34af4926e2c3ab15ffe1160a63e58b7e09833f616efff44","affectsGlobalScope":true,"impliedFormat":1},{"version":"515d0b7b9bea2e31ea4ec968e9edd2c39d3eebf4a2d5cbd04e88639819ae3b71","affectsGlobalScope":true,"impliedFormat":1},{"version":"0559b1f683ac7505ae451f9a96ce4c3c92bdc71411651ca6ddb0e88baaaad6a3","affectsGlobalScope":true,"impliedFormat":1},{"version":"0dc1e7ceda9b8b9b455c3a2d67b0412feab00bd2f66656cd8850e8831b08b537","affectsGlobalScope":true,"impliedFormat":1},{"version":"ce691fb9e5c64efb9547083e4a34091bcbe5bdb41027e310ebba8f7d96a98671","affectsGlobalScope":true,"impliedFormat":1},{"version":"8d697a2a929a5fcb38b7a65594020fcef05ec1630804a33748829c5ff53640d0","affectsGlobalScope":true,"impliedFormat":1},{"version":"4ff2a353abf8a80ee399af572debb8faab2d33ad38c4b4474cff7f26e7653b8d","affectsGlobalScope":true,"impliedFormat":1},{"version":"fb0f136d372979348d59b3f5020b4cdb81b5504192b1cacff5d1fbba29378aa1","affectsGlobalScope":true,"impliedFormat":1},{"version":"d15bea3d62cbbdb9797079416b8ac375ae99162a7fba5de2c6c505446486ac0a","affectsGlobalScope":true,"impliedFormat":1},{"version":"68d18b664c9d32a7336a70235958b8997ebc1c3b8505f4f1ae2b7e7753b87618","affectsGlobalScope":true,"impliedFormat":1},{"version":"eb3d66c8327153d8fa7dd03f9c58d351107fe824c79e9b56b462935176cdf12a","affectsGlobalScope":true,"impliedFormat":1},{"version":"38f0219c9e23c915ef9790ab1d680440d95419ad264816fa15009a8851e79119","affectsGlobalScope":true,"impliedFormat":1},{"version":"69ab18c3b76cd9b1be3d188eaf8bba06112ebbe2f47f6c322b5105a6fbc45a2e","affectsGlobalScope":true,"impliedFormat":1},{"version":"a680117f487a4d2f30ea46f1b4b7f58bef1480456e18ba53ee85c2746eeca012","affectsGlobalScope":true,"impliedFormat":1},{"version":"2f11ff796926e0832f9ae148008138ad583bd181899ab7dd768a2666700b1893","affectsGlobalScope":true,"impliedFormat":1},{"version":"4de680d5bb41c17f7f68e0419412ca23c98d5749dcaaea1896172f06435891fc","affectsGlobalScope":true,"impliedFormat":1},{"version":"954296b30da6d508a104a3a0b5d96b76495c709785c1d11610908e63481ee667","affectsGlobalScope":true,"impliedFormat":1},{"version":"ac9538681b19688c8eae65811b329d3744af679e0bdfa5d842d0e32524c73e1c","affectsGlobalScope":true,"impliedFormat":1},{"version":"0a969edff4bd52585473d24995c5ef223f6652d6ef46193309b3921d65dd4376","affectsGlobalScope":true,"impliedFormat":1},{"version":"9e9fbd7030c440b33d021da145d3232984c8bb7916f277e8ffd3dc2e3eae2bdb","affectsGlobalScope":true,"impliedFormat":1},{"version":"811ec78f7fefcabbda4bfa93b3eb67d9ae166ef95f9bff989d964061cbf81a0c","affectsGlobalScope":true,"impliedFormat":1},{"version":"717937616a17072082152a2ef351cb51f98802fb4b2fdabd32399843875974ca","affectsGlobalScope":true,"impliedFormat":1},{"version":"d7e7d9b7b50e5f22c915b525acc5a49a7a6584cf8f62d0569e557c5cfc4b2ac2","affectsGlobalScope":true,"impliedFormat":1},{"version":"71c37f4c9543f31dfced6c7840e068c5a5aacb7b89111a4364b1d5276b852557","affectsGlobalScope":true,"impliedFormat":1},{"version":"576711e016cf4f1804676043e6a0a5414252560eb57de9faceee34d79798c850","affectsGlobalScope":true,"impliedFormat":1},{"version":"89c1b1281ba7b8a96efc676b11b264de7a8374c5ea1e6617f11880a13fc56dc6","affectsGlobalScope":true,"impliedFormat":1},{"version":"74f7fa2d027d5b33eb0471c8e82a6c87216223181ec31247c357a3e8e2fddc5b","affectsGlobalScope":true,"impliedFormat":1},{"version":"d6d7ae4d1f1f3772e2a3cde568ed08991a8ae34a080ff1151af28b7f798e22ca","affectsGlobalScope":true,"impliedFormat":1},{"version":"063600664504610fe3e99b717a1223f8b1900087fab0b4cad1496a114744f8df","affectsGlobalScope":true,"impliedFormat":1},{"version":"934019d7e3c81950f9a8426d093458b65d5aff2c7c1511233c0fd5b941e608ab","affectsGlobalScope":true,"impliedFormat":1},{"version":"52ada8e0b6e0482b728070b7639ee42e83a9b1c22d205992756fe020fd9f4a47","affectsGlobalScope":true,"impliedFormat":1},{"version":"3bdefe1bfd4d6dee0e26f928f93ccc128f1b64d5d501ff4a8cf3c6371200e5e6","affectsGlobalScope":true,"impliedFormat":1},{"version":"59fb2c069260b4ba00b5643b907ef5d5341b167e7d1dbf58dfd895658bda2867","affectsGlobalScope":true,"impliedFormat":1},{"version":"639e512c0dfc3fad96a84caad71b8834d66329a1f28dc95e3946c9b58176c73a","affectsGlobalScope":true,"impliedFormat":1},{"version":"368af93f74c9c932edd84c58883e736c9e3d53cec1fe24c0b0ff451f529ceab1","affectsGlobalScope":true,"impliedFormat":1},{"version":"af3dd424cf267428f30ccfc376f47a2c0114546b55c44d8c0f1d57d841e28d74","affectsGlobalScope":true,"impliedFormat":1},{"version":"995c005ab91a498455ea8dfb63aa9f83fa2ea793c3d8aa344be4a1678d06d399","affectsGlobalScope":true,"impliedFormat":1},{"version":"959d36cddf5e7d572a65045b876f2956c973a586da58e5d26cde519184fd9b8a","affectsGlobalScope":true,"impliedFormat":1},{"version":"965f36eae237dd74e6cca203a43e9ca801ce38824ead814728a2807b1910117d","affectsGlobalScope":true,"impliedFormat":1},{"version":"3925a6c820dcb1a06506c90b1577db1fdbf7705d65b62b99dce4be75c637e26b","affectsGlobalScope":true,"impliedFormat":1},{"version":"0a3d63ef2b853447ec4f749d3f368ce642264246e02911fcb1590d8c161b8005","affectsGlobalScope":true,"impliedFormat":1},{"version":"8cdf8847677ac7d20486e54dd3fcf09eda95812ac8ace44b4418da1bbbab6eb8","affectsGlobalScope":true,"impliedFormat":1},{"version":"8444af78980e3b20b49324f4a16ba35024fef3ee069a0eb67616ea6ca821c47a","affectsGlobalScope":true,"impliedFormat":1},{"version":"3287d9d085fbd618c3971944b65b4be57859f5415f495b33a6adc994edd2f004","affectsGlobalScope":true,"impliedFormat":1},{"version":"b4b67b1a91182421f5df999988c690f14d813b9850b40acd06ed44691f6727ad","affectsGlobalScope":true,"impliedFormat":1},{"version":"df83c2a6c73228b625b0beb6669c7ee2a09c914637e2d35170723ad49c0f5cd4","affectsGlobalScope":true,"impliedFormat":1},{"version":"436aaf437562f276ec2ddbee2f2cdedac7664c1e4c1d2c36839ddd582eeb3d0a","affectsGlobalScope":true,"impliedFormat":1},{"version":"8e3c06ea092138bf9fa5e874a1fdbc9d54805d074bee1de31b99a11e2fec239d","affectsGlobalScope":true,"impliedFormat":1},{"version":"87dc0f382502f5bbce5129bdc0aea21e19a3abbc19259e0b43ae038a9fc4e326","affectsGlobalScope":true,"impliedFormat":1},{"version":"b1cb28af0c891c8c96b2d6b7be76bd394fddcfdb4709a20ba05a7c1605eea0f9","affectsGlobalScope":true,"impliedFormat":1},{"version":"2fef54945a13095fdb9b84f705f2b5994597640c46afeb2ce78352fab4cb3279","affectsGlobalScope":true,"impliedFormat":1},{"version":"ac77cb3e8c6d3565793eb90a8373ee8033146315a3dbead3bde8db5eaf5e5ec6","affectsGlobalScope":true,"impliedFormat":1},{"version":"56e4ed5aab5f5920980066a9409bfaf53e6d21d3f8d020c17e4de584d29600ad","affectsGlobalScope":true,"impliedFormat":1},{"version":"4ece9f17b3866cc077099c73f4983bddbcb1dc7ddb943227f1ec070f529dedd1","affectsGlobalScope":true,"impliedFormat":1},{"version":"0a6282c8827e4b9a95f4bf4f5c205673ada31b982f50572d27103df8ceb8013c","affectsGlobalScope":true,"impliedFormat":1},{"version":"1c9319a09485199c1f7b0498f2988d6d2249793ef67edda49d1e584746be9032","affectsGlobalScope":true,"impliedFormat":1},{"version":"e3a2a0cee0f03ffdde24d89660eba2685bfbdeae955a6c67e8c4c9fd28928eeb","affectsGlobalScope":true,"impliedFormat":1},{"version":"811c71eee4aa0ac5f7adf713323a5c41b0cf6c4e17367a34fbce379e12bbf0a4","affectsGlobalScope":true,"impliedFormat":1},{"version":"51ad4c928303041605b4d7ae32e0c1ee387d43a24cd6f1ebf4a2699e1076d4fa","affectsGlobalScope":true,"impliedFormat":1},{"version":"60037901da1a425516449b9a20073aa03386cce92f7a1fd902d7602be3a7c2e9","affectsGlobalScope":true,"impliedFormat":1},{"version":"d4b1d2c51d058fc21ec2629fff7a76249dec2e36e12960ea056e3ef89174080f","affectsGlobalScope":true,"impliedFormat":1},{"version":"22adec94ef7047a6c9d1af3cb96be87a335908bf9ef386ae9fd50eeb37f44c47","affectsGlobalScope":true,"impliedFormat":1},{"version":"196cb558a13d4533a5163286f30b0509ce0210e4b316c56c38d4c0fd2fb38405","affectsGlobalScope":true,"impliedFormat":1},{"version":"73f78680d4c08509933daf80947902f6ff41b6230f94dd002ae372620adb0f60","affectsGlobalScope":true,"impliedFormat":1},{"version":"c5239f5c01bcfa9cd32f37c496cf19c61d69d37e48be9de612b541aac915805b","affectsGlobalScope":true,"impliedFormat":1},{"version":"8e7f8264d0fb4c5339605a15daadb037bf238c10b654bb3eee14208f860a32ea","affectsGlobalScope":true,"impliedFormat":1},{"version":"782dec38049b92d4e85c1585fbea5474a219c6984a35b004963b00beb1aab538","affectsGlobalScope":true,"impliedFormat":1},{"version":"6e7ed47fee8c1a1fe61beb36290f52c2fd5ba160f4cf5632a0515404402ddcb8","impliedFormat":1},{"version":"beca1ccef36c329a3a20cff63411e64ba8009e97560886400868c37a3211a96f","impliedFormat":1},{"version":"7201711a098d5737305a9ad9f8145228a887238e3dfa2f021bafa5eee4544bef","impliedFormat":1},{"version":"0339d33fe49fbc1c70842c886195e01eafd37f7431dd7f32209dd0544c289474","impliedFormat":1},{"version":"cf70b9a6eab897a0168ef9d31ca13a9b8b69fe7f9da2c251528c076eea9c2db1","impliedFormat":1},{"version":"4a392940f4a39ea9e1ed6c369cb8acd4a856dba27968bf5026c63aeab45b385a","impliedFormat":1},{"version":"868fe9811c6e32b389cfa9b40b7f8b2ddb246ca555c916d01e1f8129a7c73b47","impliedFormat":1},{"version":"07ff5372af6b458f90290dc87d8bb82cb7db9d914b6951f54135948453997070","impliedFormat":1},{"version":"1201dba1a374e877db58ee8f5a208c68852ec2e152a0e8940950933d22cc5399","affectsGlobalScope":true,"impliedFormat":1},{"version":"4c371e04e747e3036259629c1565e2c3e5668ae91467542b8c1fb9983a39f822","impliedFormat":1},{"version":"3b251e4edc903f60ab560be43d72840f58a5bb6f6b297a78147436b6dba0bf51","impliedFormat":1},{"version":"d71abd4aabbd945767abad885d6305a36fb741400a625fb7ae89fdd974646a9a","impliedFormat":1},{"version":"84adb6ae308092304c48a438184d2e7a00f21abfe0862b9b2c0747118bf9b540","impliedFormat":1},{"version":"7d7b2605b57f63b86e9ea32d356bd80047a3e09c086619a66b6486354b193a37","impliedFormat":1},{"version":"bdd14f07b4eca0b4b5203b85b8dbc4d084c749fa590bee5ea613e1641dcd3b29","impliedFormat":99},{"version":"9c8ed5f2fba32aa9a9d46404ec4bd35de5b025af07a4952524711d0333dcace1","impliedFormat":1},{"version":"08f7f36b6530e7dcbc2dc5da29fa7dc23632988f645f44c8a84ae807c11b44bf","impliedFormat":1},{"version":"ec3b31174c8d423d8069262743b283bf4c9c28468e34af22d907ee2354d5b909","impliedFormat":1},{"version":"7aa1b29f461f1d19d95611fce63fab06f1e182a2b9d202e9ab952bd082e12802","impliedFormat":1},{"version":"9d4ab6001c3d07645dce1ad08fbcd89b6e7ae581a8e109950beea201807432ca","impliedFormat":1},{"version":"5df1aa4951ed536a476acd5803eb44724f7c1c96782109c6445863d048f80053","impliedFormat":1},{"version":"1752cc3c521701c49d819bfbf1232dc1dbe0d2cfe49409ad21bdd63d19a24210","impliedFormat":1},{"version":"861b3b1cea0c4dbfd58cd3cb7a630ea8270b4ce92091941c263f4b4c6c21119b","impliedFormat":1},{"version":"c114d4db3c899b3d3389e4ce1214cda3ab8c27aefa4ef8c2275b8673f2432c28","impliedFormat":1},{"version":"afc08e1b105a48e29c3da0661cd192dae92d3f025b2eb2a2478c9a414b4af192","impliedFormat":1},{"version":"36b2c10d01972e5aeea40e1ef3f3e1c19682c3c25d51611b66b3c1f8fe5600bd","impliedFormat":1},{"version":"a4215439305ade67fc370670b5e8e0bdcab14ac44d39edfb02ef8e0221413911","impliedFormat":1},{"version":"4924068c03dd6319b7a1bb085452b6f0cd86161e2c873a758561180052ed7060","impliedFormat":1},{"version":"64b8771754f0dafcdec003a7f2efb473bd80c3485b53fe6822d5fb5e98b4ccc7","impliedFormat":1},{"version":"e6e2832dfcec6ac23ed75d2dc362e1d31099aa7742887930cd3cc4d3ea76d9d3","impliedFormat":1},{"version":"1842acd9d93e267d4e1f0f16ad4370e9ab6b0757cda4e31789b81c07a0174ce7","impliedFormat":1},{"version":"0e8b643201231351f58d4b0eea3cf9d3b0b4e8891b5622cea3d65307acb29b90","impliedFormat":1},{"version":"910d46429b15cab059118f887fff8cda42987abf6f7b2de5a109029b7c091c87","affectsGlobalScope":true,"impliedFormat":1},"7221256e2d857fcc7e715d0f264c3b0ef97c551a9d18e1ec2c3f3394623777ef",{"version":"d153a11543fd884b596587ccd97aebbeed950b26933ee000f94009f1ab142848","affectsGlobalScope":true,"impliedFormat":1},{"version":"378281aa35786c27d5811af7e6bcaa492eebd0c7013d48137c35bbc69a2b9751","affectsGlobalScope":true,"impliedFormat":1},{"version":"3af97acf03cc97de58a3a4bc91f8f616408099bc4233f6d0852e72a8ffb91ac9","affectsGlobalScope":true,"impliedFormat":1},{"version":"1b2dd1cbeb0cc6ae20795958ba5950395ebb2849b7c8326853dd15530c77ab0c","affectsGlobalScope":true,"impliedFormat":1},{"version":"1db0b7dca579049ca4193d034d835f6bfe73096c73663e5ef9a0b5779939f3d0","affectsGlobalScope":true,"impliedFormat":1},{"version":"387a023d363f755eb63450a66c28b14cdd7bc30a104565e2dbf0a8988bb4a56c","affectsGlobalScope":true,"impliedFormat":1},{"version":"9798340ffb0d067d69b1ae5b32faa17ab31b82466a3fc00d8f2f2df0c8554aaa","affectsGlobalScope":true,"impliedFormat":1},{"version":"f26b11d8d8e4b8028f1c7d618b22274c892e4b0ef5b3678a8ccbad85419aef43","affectsGlobalScope":true,"impliedFormat":1},{"version":"cdcf9ea426ad970f96ac930cd176d5c69c6c24eebd9fc580e1572d6c6a88f62c","impliedFormat":1},{"version":"23cd712e2ce083d68afe69224587438e5914b457b8acf87073c22494d706a3d0","impliedFormat":1},{"version":"156a859e21ef3244d13afeeba4e49760a6afa035c149dda52f0c45ea8903b338","impliedFormat":1},{"version":"10ec5e82144dfac6f04fa5d1d6c11763b3e4dbbac6d99101427219ab3e2ae887","impliedFormat":1},{"version":"615754924717c0b1e293e083b83503c0a872717ad5aa60ed7f1a699eb1b4ea5c","impliedFormat":1},{"version":"074de5b2fdead0165a2757e3aaef20f27a6347b1c36adea27d51456795b37682","impliedFormat":1},{"version":"68834d631c8838c715f225509cfc3927913b9cc7a4870460b5b60c8dbdb99baf","impliedFormat":1},{"version":"24371e69a38fc33e268d4a8716dbcda430d6c2c414a99ff9669239c4b8f40dea","impliedFormat":1},{"version":"ccab02f3920fc75c01174c47fcf67882a11daf16baf9e81701d0a94636e94556","impliedFormat":1},{"version":"3e11fce78ad8c0e1d1db4ba5f0652285509be3acdd519529bc8fcef85f7dafd9","impliedFormat":1},{"version":"ea6bc8de8b59f90a7a3960005fd01988f98fd0784e14bc6922dde2e93305ec7d","impliedFormat":1},{"version":"36107995674b29284a115e21a0618c4c2751b32a8766dd4cb3ba740308b16d59","impliedFormat":1},{"version":"914a0ae30d96d71915fc519ccb4efbf2b62c0ddfb3a3fc6129151076bc01dc60","impliedFormat":1},{"version":"9c32412007b5662fd34a8eb04292fb5314ec370d7016d1c2fb8aa193c807fe22","impliedFormat":1},{"version":"7fd1b31fd35876b0aa650811c25ec2c97a3c6387e5473eb18004bed86cdd76b6","impliedFormat":1},{"version":"4d327f7d72ad0918275cea3eee49a6a8dc8114ae1d5b7f3f5d0774de75f7439a","impliedFormat":1},{"version":"6ebe8ebb8659aaa9d1acbf3710d7dae3e923e97610238b9511c25dc39023a166","impliedFormat":1},{"version":"e85d7f8068f6a26710bff0cc8c0fc5e47f71089c3780fbede05857331d2ddec9","impliedFormat":1},{"version":"7befaf0e76b5671be1d47b77fcc65f2b0aad91cc26529df1904f4a7c46d216e9","impliedFormat":1},{"version":"0a60a292b89ca7218b8616f78e5bbd1c96b87e048849469cccb4355e98af959a","impliedFormat":1},{"version":"0b6e25234b4eec6ed96ab138d96eb70b135690d7dd01f3dd8a8ab291c35a683a","impliedFormat":1},{"version":"9666f2f84b985b62400d2e5ab0adae9ff44de9b2a34803c2c5bd3c8325b17dc0","impliedFormat":1},{"version":"40cd35c95e9cf22cfa5bd84e96408b6fcbca55295f4ff822390abb11afbc3dca","impliedFormat":1},{"version":"b1616b8959bf557feb16369c6124a97a0e74ed6f49d1df73bb4b9ddf68acf3f3","impliedFormat":1},{"version":"5b03a034c72146b61573aab280f295b015b9168470f2df05f6080a2122f9b4df","impliedFormat":1},{"version":"40b463c6766ca1b689bfcc46d26b5e295954f32ad43e37ee6953c0a677e4ae2b","impliedFormat":1},{"version":"249b9cab7f5d628b71308c7d9bb0a808b50b091e640ba3ed6e2d0516f4a8d91d","impliedFormat":1},{"version":"80aae6afc67faa5ac0b32b5b8bc8cc9f7fa299cff15cf09cc2e11fd28c6ae29e","impliedFormat":1},{"version":"f473cd2288991ff3221165dcf73cd5d24da30391f87e85b3dd4d0450c787a391","impliedFormat":1},{"version":"499e5b055a5aba1e1998f7311a6c441a369831c70905cc565ceac93c28083d53","impliedFormat":1},{"version":"8aee8b6d4f9f62cf3776cda1305fb18763e2aade7e13cea5bbe699112df85214","impliedFormat":1},{"version":"c63b9ada8c72f95aac5db92aea07e5e87ec810353cdf63b2d78f49a58662cf6c","impliedFormat":1},{"version":"1cc2a09e1a61a5222d4174ab358a9f9de5e906afe79dbf7363d871a7edda3955","impliedFormat":1},{"version":"5d0375ca7310efb77e3ef18d068d53784faf62705e0ad04569597ae0e755c401","impliedFormat":1},{"version":"59af37caec41ecf7b2e76059c9672a49e682c1a2aa6f9d7dc78878f53aa284d6","impliedFormat":1},{"version":"addf417b9eb3f938fddf8d81e96393a165e4be0d4a8b6402292f9c634b1cb00d","impliedFormat":1},{"version":"b64d4d1c5f877f9c666e98e833f0205edb9384acc46e98a1fef344f64d6aba44","impliedFormat":1},{"version":"adf27937dba6af9f08a68c5b1d3fce0ca7d4b960c57e6d6c844e7d1a8e53adae","impliedFormat":1},{"version":"12950411eeab8563b349cb7959543d92d8d02c289ed893d78499a19becb5a8cc","impliedFormat":1},{"version":"2e85db9e6fd73cfa3d7f28e0ab6b55417ea18931423bd47b409a96e4a169e8e6","impliedFormat":1},{"version":"c46e079fe54c76f95c67fb89081b3e399da2c7d109e7dca8e4b58d83e332e605","impliedFormat":1},{"version":"c9381908473a1c92cb8c516b184e75f4d226dad95c3a85a5af35f670064d9a2f","impliedFormat":1},{"version":"f724236417941ea77ec8d38c6b7021f5fb7f8521c7f8c1538e87661f2c6a0774","affectsGlobalScope":true,"impliedFormat":1},{"version":"1cf059eaf468efcc649f8cf6075d3cb98e9a35a0fe9c44419ec3d2f5428d7123","affectsGlobalScope":true,"impliedFormat":1},{"version":"e7721c4f69f93c91360c26a0a84ee885997d748237ef78ef665b153e622b36c1","affectsGlobalScope":true,"impliedFormat":1},{"version":"d97fb21da858fb18b8ae72c314e9743fd52f73ebe2764e12af1db32fc03f853f","affectsGlobalScope":true,"impliedFormat":1},{"version":"4ea15fd99b2e34cb25fe8346c955000bb70c8b423ae4377a972ef46bfb37f595","impliedFormat":1},{"version":"7cf69dd5502c41644c9e5106210b5da7144800670cbe861f66726fa209e231c4","impliedFormat":1},{"version":"72c1f5e0a28e473026074817561d1bc9647909cf253c8d56c41d1df8d95b85f7","impliedFormat":1},{"version":"f9b4137a0d285bd77dba2e6e895530112264310ae47e07bf311feae428fb8b61","affectsGlobalScope":true,"impliedFormat":1},{"version":"c06b2652ffeb89afd0f1c52c165ced77032f9cd09bc481153fbd6b5504c69494","impliedFormat":1},{"version":"51aecd2df90a3cffea1eb4696b33b2d78594ea2aa2138e6b9471ec4841c6c2ee","impliedFormat":1},{"version":"9d8f9e63e29a3396285620908e7f14d874d066caea747dc4b2c378f0599166b4","affectsGlobalScope":true,"impliedFormat":1},{"version":"5524481e56c48ff486f42926778c0a3cce1cc85dc46683b92b1271865bcf015a","impliedFormat":1},{"version":"612422d5ba6b4a5c4537f423e9199645468ad80a689801da63ab7edb43f7b835","impliedFormat":1},{"version":"db9ada976f9e52e13f7ae8b9a320f4b67b87685938c5879187d8864b2fbe97f3","impliedFormat":1},{"version":"9f39e70a354d0fba29ac3cdf6eca00b7f9e96f64b2b2780c432e8ea27f133743","impliedFormat":1},{"version":"0dace96cc0f7bc6d0ee2044921bdf19fe42d16284dbcc8ae200800d1c9579335","impliedFormat":1},{"version":"a2e2bbde231b65c53c764c12313897ffdfb6c49183dd31823ee2405f2f7b5378","impliedFormat":1},{"version":"1cbdcdef62bf42688e5d825898c3a59458466c48ad8a4ef3f88d8a1cd04310d6","impliedFormat":1},{"version":"c64e1888baaa3253ca4405b455e4bf44f76357868a1bd0a52998ade9a092ad78","affectsGlobalScope":true,"impliedFormat":1},{"version":"dc8c6f5322961b56d9906601b20798725df60baeab45ec014fba9f795d5596fd","impliedFormat":1},{"version":"67e435fa530778903f5525904e6645b7368eb5ac622055febd19bb399e328ccd","impliedFormat":1},{"version":"060d305fe4494d8cb2b99d620928d369d1ee55c1645f5e729a2aca07d0f108cb","impliedFormat":1},{"version":"5b22bf96be06fca1e134e3a85351ffe7aa2edf0c9a5bd175b7239ee48186dbf5","impliedFormat":1},{"version":"0c50296ee73dae94efc3f0da4936b1146ca6ce2217acfabb44c19c9a33fa30e5","impliedFormat":1},{"version":"bbf42f98a5819f4f06e18c8b669a994afe9a17fe520ae3454a195e6eabf7700d","impliedFormat":1},{"version":"5b48cc670da1dfe926036deaf349085caf822def460a6d50de23f1cc12a5f8cd","impliedFormat":1},{"version":"418f34087d52d001e2688a6282a5de9bf583ff771ed5546af0ae36e4f60a458b","affectsGlobalScope":true,"impliedFormat":1},{"version":"036c9a03b01281f99f8251fdc7088e894566be44b3f139a9d48501a978b611df","impliedFormat":1},{"version":"ff65b8a8bd380c6d129becc35de02f7c29ad7ce03300331ca91311fb4044d1a9","impliedFormat":1},{"version":"04bf1aa481d1adfb16d93d76e44ce71c51c8ef68039d849926551199489637f6","impliedFormat":1},{"version":"2c9adcc85574b002c9a6311ff2141055769e0071856ec979d92ff989042b1f1b","affectsGlobalScope":true,"impliedFormat":1},{"version":"1569ad5969ae0de6ad0bdfaaab0dabcd8878bc3147ab096206eed2019bb84e7f","affectsGlobalScope":true,"impliedFormat":1},{"version":"a58a15da4c5ba3df60c910a043281256fa52d36a0fcdef9b9100c646282e88dd","impliedFormat":1},{"version":"b36beffbf8acdc3ebc58c8bb4b75574b31a2169869c70fc03f82895b93950a12","impliedFormat":1},{"version":"42a350ce4f6f291198dc89833afcc4fd078248b4e1fdc9d05c846c66a670f710","impliedFormat":1},{"version":"77fbe5eecb6fac4b6242bbf6eebfc43e98ce5ccba8fa44e0ef6a95c945ff4d98","impliedFormat":1},{"version":"8c81fd4a110490c43d7c578e8c6f69b3af01717189196899a6a44f93daa57a3a","impliedFormat":1},{"version":"5fb39858b2459864b139950a09adae4f38dad87c25bf572ce414f10e4bd7baab","impliedFormat":1},{"version":"b03754211d839cdc48979996525a32eb62130682c2f9801dfc2f25533ce7238d","impliedFormat":1},{"version":"3910dab597c40e173bf0e0d419d3ce9682c54ebf6ae84849f9b829b1451a17ec","impliedFormat":1},{"version":"37ba7b45141a45ce6e80e66f2a96c8a5ab1bcef0fc2d0f56bb58df96ec67e972","impliedFormat":1},{"version":"45650f47bfb376c8a8ed39d4bcda5902ab899a3150029684ee4c10676d9fbaee","impliedFormat":1},{"version":"486c074a5c0f2254345c0d1c9540380f5463999e42d7e1a159305ea823d3c4b1","affectsGlobalScope":true,"impliedFormat":1},{"version":"c119835edf36415081dfd9ed15fc0cd37aaa28d232be029ad073f15f3d88c323","impliedFormat":1},{"version":"f4d99ac08c4097a3cc202bec2c7198c19dcdd80d4ec6c62d1356b10d03b119d5","impliedFormat":1},{"version":"9705cd157ffbb91c5cab48bdd2de5a437a372e63f870f8a8472e72ff634d47c1","affectsGlobalScope":true,"impliedFormat":1},{"version":"ae86f30d5d10e4f75ce8dcb6e1bd3a12ecec3d071a21e8f462c5c85c678efb41","impliedFormat":1},{"version":"ca77e83162eccec633513723d178d4203bdd5465297267696be08013bab0aa1d","impliedFormat":1},{"version":"e03460fe72b259f6d25ad029f085e4bedc3f90477da4401d8fbc1efa9793230e","impliedFormat":1},{"version":"4286a3a6619514fca656089aee160bb6f2e77f4dd53dc5a96b26a0b4fc778055","impliedFormat":1},{"version":"f61c153d5abbe4381a1fba0d41be0babdd5de51c626ee7ff14cede14dedc33f1","affectsGlobalScope":true,"impliedFormat":1},{"version":"7803171d745ab18e77f16bf82e742268ff72b7f7382ab191e4277527580c2d89","affectsGlobalScope":true,"impliedFormat":1},{"version":"0e9ba65cd3d6d194bdda7343f9f2917f7144ead96a924ca58d1a14919992dc20","impliedFormat":1},{"version":"255d948f87f24ffd57bcb2fdf95792fd418a2e1f712a98cf2cce88744d75085c","impliedFormat":1},{"version":"0d5b085f36e6dc55bc6332ecb9c733be3a534958c238fb8d8d18d4a2b6f2a15a","impliedFormat":1},{"version":"0b0dfb2d3e8420ead06f6a11acfb02ddcec42257e6ce391993e895ba0af86de4","affectsGlobalScope":true,"impliedFormat":1},{"version":"bfd3b3c21a56104693183942e221c1896ee23bcb8f8d91ab0b941f7b32985411","impliedFormat":1},{"version":"d7e9ab1b0996639047c61c1e62f85c620e4382206b3abb430d9a21fb7bc23c77","impliedFormat":1},{"version":"d34aa8df2d0b18fb56b1d772ff9b3c7aea7256cf0d692f969be6e1d27b74d660","impliedFormat":1},{"version":"93a3b8e57c68e348fc4054b245bd7cf4893225f56c991028844b693c2fa8c03c","impliedFormat":1},{"version":"2f5747b1508ccf83fad0c251ba1e5da2f5a30b78b09ffa1cfaf633045160afed","impliedFormat":1},{"version":"99701c7099ae138609a8e78f903a55a25a644effcffbe69c217fd54ecd9be730","affectsGlobalScope":true,"impliedFormat":1},{"version":"b71c603a539078a5e3a039b20f2b0a0d1708967530cf97dec8850a9ca45baa2b","impliedFormat":1},{"version":"168d88e14e0d81fe170e0dadd38ae9d217476c11435ea640ddb9b7382bdb6c1f","impliedFormat":1},{"version":"104c67f0da1bdf0d94865419247e20eded83ce7f9911a1aa75fc675c077ca66e","impliedFormat":1},{"version":"cc0d0b339f31ce0ab3b7a5b714d8e578ce698f1e13d7f8c60bfb766baeb1d35c","impliedFormat":1},{"version":"d34aa8df2d0b18fb56b1d772ff9b3c7aea7256cf0d692f969be6e1d27b74d660","impliedFormat":1},{"version":"93a3b8e57c68e348fc4054b245bd7cf4893225f56c991028844b693c2fa8c03c","impliedFormat":1},{"version":"2f5747b1508ccf83fad0c251ba1e5da2f5a30b78b09ffa1cfaf633045160afed","impliedFormat":1},{"version":"90407bbaa24977b8a6a90861148ac98d8652afe69992a90d823f29e9807fe2d7","affectsGlobalScope":true,"impliedFormat":1},{"version":"b71c603a539078a5e3a039b20f2b0a0d1708967530cf97dec8850a9ca45baa2b","impliedFormat":1},{"version":"d3f2d715f57df3f04bf7b16dde01dec10366f64fce44503c92b8f78f614c1769","impliedFormat":1},{"version":"cb90077223cc1365fa21ef0911a1f9b8f2f878943523d97350dc557973ca3823","impliedFormat":1},{"version":"18f1541b81b80d806120a3489af683edfb811deb91aeca19735d9bb2613e6311","impliedFormat":1},{"version":"232f118ae64ab84dcd26ddb60eaed5a6e44302d36249abf05e9e3fc2cbb701a2","impliedFormat":1},{"version":"85652d7bb13bd2141b3d0c68d07ac1a11e933dd32ca2bb4b1b83b8aa5f62251c","impliedFormat":1},{"version":"5929864ce17fba74232584d90cb721a89b7ad277220627cc97054ba15a98ea8f","impliedFormat":1},{"version":"763fe0f42b3d79b440a9b6e51e9ba3f3f91352469c1e4b3b67bfa4ff6352f3f4","impliedFormat":1},{"version":"25c8056edf4314820382a5fdb4bb7816999acdcb929c8f75e3f39473b87e85bc","impliedFormat":1},{"version":"c464d66b20788266e5353b48dc4aa6bc0dc4a707276df1e7152ab0c9ae21fad8","impliedFormat":1},{"version":"78d0d27c130d35c60b5e5566c9f1e5be77caf39804636bc1a40133919a949f21","impliedFormat":1},{"version":"c6fd2c5a395f2432786c9cb8deb870b9b0e8ff7e22c029954fabdd692bff6195","impliedFormat":1},{"version":"1d6e127068ea8e104a912e42fc0a110e2aa5a66a356a917a163e8cf9a65e4a75","impliedFormat":1},{"version":"5ded6427296cdf3b9542de4471d2aa8d3983671d4cac0f4bf9c637208d1ced43","impliedFormat":1},{"version":"7f182617db458e98fc18dfb272d40aa2fff3a353c44a89b2c0ccb3937709bfb5","impliedFormat":1},{"version":"cadc8aced301244057c4e7e73fbcae534b0f5b12a37b150d80e5a45aa4bebcbd","impliedFormat":1},{"version":"385aab901643aa54e1c36f5ef3107913b10d1b5bb8cbcd933d4263b80a0d7f20","impliedFormat":1},{"version":"9670d44354bab9d9982eca21945686b5c24a3f893db73c0dae0fd74217a4c219","impliedFormat":1},{"version":"0b8a9268adaf4da35e7fa830c8981cfa22adbbe5b3f6f5ab91f6658899e657a7","impliedFormat":1},{"version":"11396ed8a44c02ab9798b7dca436009f866e8dae3c9c25e8c1fbc396880bf1bb","impliedFormat":1},{"version":"ba7bc87d01492633cb5a0e5da8a4a42a1c86270e7b3d2dea5d156828a84e4882","impliedFormat":1},{"version":"4893a895ea92c85345017a04ed427cbd6a1710453338df26881a6019432febdd","impliedFormat":1},{"version":"c21dc52e277bcfc75fac0436ccb75c204f9e1b3fa5e12729670910639f27343e","impliedFormat":1},{"version":"13f6f39e12b1518c6650bbb220c8985999020fe0f21d818e28f512b7771d00f9","impliedFormat":1},{"version":"9b5369969f6e7175740bf51223112ff209f94ba43ecd3bb09eefff9fd675624a","impliedFormat":1},{"version":"4fe9e626e7164748e8769bbf74b538e09607f07ed17c2f20af8d680ee49fc1da","impliedFormat":1},{"version":"24515859bc0b836719105bb6cc3d68255042a9f02a6022b3187948b204946bd2","impliedFormat":1},{"version":"ea0148f897b45a76544ae179784c95af1bd6721b8610af9ffa467a518a086a43","impliedFormat":1},{"version":"24c6a117721e606c9984335f71711877293a9651e44f59f3d21c1ea0856f9cc9","impliedFormat":1},{"version":"dd3273ead9fbde62a72949c97dbec2247ea08e0c6952e701a483d74ef92d6a17","impliedFormat":1},{"version":"405822be75ad3e4d162e07439bac80c6bcc6dbae1929e179cf467ec0b9ee4e2e","impliedFormat":1},{"version":"0db18c6e78ea846316c012478888f33c11ffadab9efd1cc8bcc12daded7a60b6","impliedFormat":1},{"version":"e61be3f894b41b7baa1fbd6a66893f2579bfad01d208b4ff61daef21493ef0a8","impliedFormat":1},{"version":"bd0532fd6556073727d28da0edfd1736417a3f9f394877b6d5ef6ad88fba1d1a","impliedFormat":1},{"version":"89167d696a849fce5ca508032aabfe901c0868f833a8625d5a9c6e861ef935d2","impliedFormat":1},{"version":"615ba88d0128ed16bf83ef8ccbb6aff05c3ee2db1cc0f89ab50a4939bfc1943f","impliedFormat":1},{"version":"a4d551dbf8746780194d550c88f26cf937caf8d56f102969a110cfaed4b06656","impliedFormat":1},{"version":"8bd86b8e8f6a6aa6c49b71e14c4ffe1211a0e97c80f08d2c8cc98838006e4b88","impliedFormat":1},{"version":"317e63deeb21ac07f3992f5b50cdca8338f10acd4fbb7257ebf56735bf52ab00","impliedFormat":1},{"version":"4732aec92b20fb28c5fe9ad99521fb59974289ed1e45aecb282616202184064f","impliedFormat":1},{"version":"2e85db9e6fd73cfa3d7f28e0ab6b55417ea18931423bd47b409a96e4a169e8e6","impliedFormat":1},{"version":"c46e079fe54c76f95c67fb89081b3e399da2c7d109e7dca8e4b58d83e332e605","impliedFormat":1},{"version":"bf67d53d168abc1298888693338cb82854bdb2e69ef83f8a0092093c2d562107","impliedFormat":1},{"version":"6efc68a04c4246e8094b2cedc3ff0362692400ac584c55adb61b1b600e87f35b","impliedFormat":1},{"version":"9c050864eda338f75b7686cf2a73b5fbc26f413da865bf6d634704e67d094f02","impliedFormat":1},{"version":"7b77539db0683e287a0424a8a9eb2255a52054b2a7ba6ec477a67f594293abe0","impliedFormat":1},{"version":"b0c3718c44ae65a562cfb3e8715de949579b41ae663c489528e1554a445ab327","impliedFormat":1},{"version":"5ceebe6f150a5c73e95165f82ebb2f4c9b6b0e29bf3c7c0d37a6b17c4bb95d00","impliedFormat":1},{"version":"b2d82eec62cd8dc67e76f48202c6f7f960bf2da43330049433b3789f9629aa17","impliedFormat":1},{"version":"e32e40fc15d990701d0aec5c6d45fffae084227cadded964cc63650ba25db7cc","impliedFormat":1},{"version":"25c198a6003c507687ed1350a403df82332e6651a1586c7da08cfa74ead291f6","impliedFormat":1},{"version":"543aa245d5822952f0530c19cb290a99bc337844a677b30987a23a1727688784","impliedFormat":1},{"version":"8473fdf1a96071669e4455ee3ab547239e06ac6590e7bdb1dc3369e772c897a0","impliedFormat":1},{"version":"707c3921c82c82944699adbe1d2f0f69ccbc9f51074ca15d8206676a9f9199ab","impliedFormat":1},{"version":"f025aff69699033567ebb4925578dedb18f63b4aa185f85005451cfd5fc53343","impliedFormat":1},{"version":"2aa6d7fd0402e9039708183ccfd6f9a8fdbc69a3097058920fefbd0b60c67c74","impliedFormat":1},{"version":"393afda5b6d31c5baf8470d9cf208262769b10a89f9492c196d0f015ce3c512f","impliedFormat":1},{"version":"eaaa7930f984d65240620f05884873cadebc12ffb45fa19e633bf0161d135e78","impliedFormat":1},{"version":"f2d4dca61c8b5095d8fadd4e68bc48304b8902fb5f4ea8f2b2a034cfad7e7eb9","impliedFormat":1},{"version":"fab3efc839bc543cf28dd875c3b07bb9bf7de73e0316fc2dd1ebceff11132e44","impliedFormat":1},{"version":"c1968716d0d10dbc5aa39be55432466aa29cf28e3c9b13056d95993bf46f0a7f","impliedFormat":1},{"version":"907320c9b4ed9b8fc59876cc8bd25cf629aeec43617642ad90dfa83c1f430feb","impliedFormat":1},{"version":"a627ecdf6b6639db9e372d8bc1623aa6a36613eac561d5191e141b297d804a16","impliedFormat":1},{"version":"69b114a88e19f56e5d953a0340986946b10494a67aeb77772e5cd8e4cb626f0b","impliedFormat":1},{"version":"f36e814b27a7f71c366abd6a1cac0ebbca07d1e51aba06febfcc17104ee07b01","impliedFormat":1},{"version":"089dccda8343ebd9b71f789e3d34d05ca9ffd83ae8a9257e32acffae36db3762","impliedFormat":1},{"version":"8d6953f02a278bda583b1c6f90293008805f16d08a39f27b3141927b4314df4f","impliedFormat":1},{"version":"7b85e3ea140603b621e92f36f4d2ab9c6cb657d3c79d038724f0d6df02b59554","impliedFormat":1},{"version":"c2fa79fd37e4b0e4040de9d8db1b79accb1f8f63b3458cd0e5dac9d4f9e6f3f1","impliedFormat":1},{"version":"94ed2e4dc0a5a2c6cadd26cde5e961aa4d4431f0aa72f3c3ad62ba19f65e5218","impliedFormat":1},{"version":"6f90d00ac7797a8212bbb2f8940697fe3fa7b7f9e9af94bee929fd6ff24c21ba","impliedFormat":1},{"version":"4a6ae4ef1ec5f5e76ab3a48c9f118a9bac170aba1a73e02d9c151b1a6ac84fb3","impliedFormat":1},{"version":"474bd6a05b43eca468895c62e2efb5fa878e0a29f7bf2ba973409366a0a23886","impliedFormat":1},{"version":"1506d52b1eb12c2ea7bff492e4244dad7f50ec8a7a1851af5bd5519e77824fcd","impliedFormat":1},{"version":"30734b36d7c1b1024526d77c716ad88427edaf8929c4566b9c629b09939dc1fe","impliedFormat":1},{"version":"222494da0cb80266cbe7eb995090bfba8db678260c7e276a9a53664ae55a8533","impliedFormat":1},{"version":"b15ed13c288b52e4b16c4e44fddeb73d25a450275cca446229a5f2eb7f152f6e","impliedFormat":1},{"version":"8f62905f50830a638fd1a5ff68d9c8f2c1347ff046908eeb9119d257e8e8ae4a","impliedFormat":1},{"version":"3768c97dc254a0ceb20c80ebc9eb42e754b7a742ce85157db3fe93fd5a97b8fe","impliedFormat":1},{"version":"02376ade86f370c27a3c2cc20f44d135cb2289660ddb83f80227bd4da5f4079f","impliedFormat":1},{"version":"71725ba9235f9d2aa02839162b1df2df59fd9dd91c110a54ea02112243d7a4d9","impliedFormat":1},{"version":"1ab86e02e3aa2a02e178927a5a2804b5d45448b2e9c0d4e79899f204cfea5715","impliedFormat":1},{"version":"5da8b746f1ab44970cf5fb0eafe81c1e862a804e46699af5d1f8a19791943bb2","impliedFormat":1},{"version":"5e098f7d1ad823de488ed1d2c917a2a2a2ecf0b8539f0ce21bd00dc680d56aad","impliedFormat":1},{"version":"28efc89460e0dedd4283450589d8a9036111aab04895365ebd7f4b58f242fac8","impliedFormat":1},{"version":"d782e571cb7d6ec0f0645957ed843d00e3f8577e08cc2940f400c931bc47a8df","impliedFormat":99},{"version":"9167246623f181441e6116605221268d94e33a1ebd88075e2dc80133c928ae7e","impliedFormat":99},{"version":"dc1a838d8a514b6de9fbce3bd5e6feb9ccfe56311e9338bb908eb4d0d966ecaf","impliedFormat":99},{"version":"186f09ed4b1bc1d5a5af5b1d9f42e2d798f776418e82599b3de16423a349d184","impliedFormat":99},{"version":"d692ae73951775d2448df535ce8bc8abf162dc343911fedda2c37b8de3b20d8e","impliedFormat":99},{"version":"ea161c2d21dd81c1b204ff9e3274d87fa7fc7ba3968a0bf59b5bd2416794fa2d","impliedFormat":99},{"version":"07fcc9be98e12bd2f0f71a501a9bfbe2e53d38c50e8a5e84223fdd05bd8749c5","impliedFormat":1},{"version":"8c724ec27deda8f7ecdca0f22d9bb8c97a4507500ec645f49dea9c73184c2512","impliedFormat":1},{"version":"25be1eb939c9c63242c7a45446edb20c40541da967f43f1aa6a00ed53c0552db","impliedFormat":1},"a81b69ce9a83fb769048b8188b3f8cf1a18b2379fdece1c758e1436143597d3b","3abbf624870b16743376a1a6da2bfecfabee7179207a9827c3f02ad76e53cc05","08947077dfc8881421cc9099288c14761450585210fafd80e838a0061a6c7986","00f8b00eeef10481f93bd70946817cffff41cdee9d8f7a5008ec6655877fb4d7","acf1eed4c6132298c088663ce431c4a9386e1e3ce94d569db9cb506ba126b150",{"version":"751764bb94219b4ce8f5475dc35d3de2e432fea01a0c9610cd7f69ad05e398c6","impliedFormat":1},{"version":"ee70b8037ecdf0de6c04f35277f253663a536d7e38f1539d270e4e916d225a3f","affectsGlobalScope":true,"impliedFormat":1},{"version":"a7ca8df4f2931bef2aa4118078584d84a0b16539598eaadf7dce9104dfaa381c","impliedFormat":1},{"version":"11443a1dcfaaa404c68d53368b5b818712b95dd19f188cab1669c39bee8b84b3","impliedFormat":1},{"version":"36977c14a7f7bfc8c0426ae4343875689949fb699f3f84ecbe5b300ebf9a2c55","impliedFormat":1},{"version":"035d0934d304483f07148427a5bd5b98ac265dae914a6b49749fe23fbd893ec7","impliedFormat":99},{"version":"e2ed5b81cbed3a511b21a18ab2539e79ac1f4bc1d1d28f8d35d8104caa3b429f","impliedFormat":99},{"version":"161c8e0690c46021506e32fda85956d785b70f309ae97011fd27374c065cac9b","affectsGlobalScope":true,"impliedFormat":1},{"version":"402e5c534fb2b85fa771170595db3ac0dd532112c8fa44fc23f233bc6967488b","impliedFormat":1},{"version":"52dcc257df5119fb66d864625112ce5033ac51a4c2afe376a0b299d2f7f76e4a","impliedFormat":1},{"version":"e5bab5f871ef708d52d47b3e5d0aa72a08ee7a152f33931d9a60809711a2a9a3","impliedFormat":1},{"version":"e16dc2a81595736024a206c7d5c8a39bfe2e6039208ef29981d0d95434ba8fcf","impliedFormat":1},{"version":"cc4a4903fb698ca1d961d4c10dce658aa3a479faf40509d526f122b044eaf6a4","impliedFormat":1},{"version":"19ee8416e6473ed6c7adb868fa796b5653cf0fa2a337658e677eaa0d134388c3","impliedFormat":1},{"version":"1328ab4e442614b28cdb3d4b414cf68325c0da0dca07287a338d0654b7a00261","impliedFormat":1},{"version":"a039dc21f045919f3cbee2ec13812cc6cc3eebc99dae4be00973230f468d19a6","impliedFormat":1},{"version":"3fbe57af01460e49dcd29df55d6931e1672bc6f1be0fb073d11410bc16f9037d","impliedFormat":1},{"version":"f760be449e8562ec5c09bb5187e8e1eabf3c113c0c58cddda53ef8c69f3e2131","impliedFormat":1},{"version":"44325ed13294fce6ab825b82947bbeed2611db7dad9d9135260192f375e5a189","impliedFormat":1},{"version":"e392e8fb5b514eafc585601c1d781485aa6dd6a320e75daf1064a4c6918a1b45","impliedFormat":1},{"version":"46e4a36e8ddbdfb4e7330e11c81c970dc8b218611df9183d39c41c5f8c653b55","impliedFormat":1},{"version":"370bde134aa8c2abc926d0e99d3a4d5d5dba65c6ee65459137e4f02670cbf841","impliedFormat":1},{"version":"6332f565867cf4a740a70e30f31cefba37ef7cebcf74f22eab8d744fde6d193e","impliedFormat":1},{"version":"2977b7884aedc895a1d0c9c210c7cf3272c29d6959a08a6fa3ff71e0aff08175","impliedFormat":1},{"version":"17f2922d41ddd032830a91371c948cd9ce903b35c95adca72271a54584f19b0b","impliedFormat":1},{"version":"3eed76ede2a1a14d7c9bb0a642041282dcc264811139d3dd275c9fe14efc9840","impliedFormat":1},{"version":"e3cf0611709328b449ec13f8c436712d62003620ce480139fae46ce001c2ee9f","impliedFormat":1},{"version":"3fd8a5aefd8c3feb3936ca66f5aa89dff7bf6e6537b4158dbd0f6e0d65ed3b9e","impliedFormat":1},{"version":"a18642ddf216f162052a16cba0944892c4c4c977d3306a87cb673d46abbb0cbf","impliedFormat":1},{"version":"41c41c6e90133bb2a14f7561f29944771886e5535945b2b372e2f6ed6987746e","impliedFormat":1},{"version":"4ec16d7a4e366c06a4573d299e15fe6207fc080f41beac5da06f4af33ea9761e","impliedFormat":1},{"version":"7870becb94cbc11d2d01b77c4422589adcba4d8e59f726246d40cd0d129784d8","affectsGlobalScope":true,"impliedFormat":1},{"version":"7f698624bbbb060ece7c0e51b7236520ebada74b747d7523c7df376453ed6fea","impliedFormat":1},{"version":"f70b8328a15ca1d10b1436b691e134a49bc30dcf3183a69bfaa7ba77e1b78ecd","impliedFormat":1},{"version":"d9030fc0c412a31e7e13d189b9ad032b5177c20217add0f24fd3fff0cf272882","impliedFormat":99},"944946a6c9f734387aeb8f7ccebd9c22da1cf572847beb5b09d79d5bc2712b1b","c7b7cc4b3a6b6a08f0a4fb916bb4d4e41804d5767611bce43d4c1ad53a198192",{"version":"878cca70d0472e4cd4d35298e5206f5f90f55a0ec4199da41ec6131d40faf155","impliedFormat":1},"75f8535a05a34d4dd163fd4616485cd71acdec757adac7c72513c649fdbcb9ef",{"version":"7e29f41b158de217f94cb9676bf9cbd0cd9b5a46e1985141ed36e075c52bf6ad","affectsGlobalScope":true,"impliedFormat":1},{"version":"ac51dd7d31333793807a6abaa5ae168512b6131bd41d9c5b98477fc3b7800f9f","impliedFormat":1},{"version":"dc782ff85b2cb10075ecffc158af7bfb27ff97bf8491c917efea0c3d622d5ac4","impliedFormat":1},{"version":"5ae7e40292c58d2fa478fdc1a818be0f3aa22298841a4457038a892217186d2b","impliedFormat":1},{"version":"c1a2e05eb6d7ca8d7e4a7f4c93ccf0c2857e842a64c98eaee4d85841ee9855e6","impliedFormat":1},{"version":"835fb2909ce458740fb4a49fc61709896c6864f5ce3db7f0a88f06c720d74d02","impliedFormat":1},{"version":"6e5857f38aa297a859cab4ec891408659218a5a2610cd317b6dcbef9979459cc","impliedFormat":1},{"version":"ead8e39c2e11891f286b06ae2aa71f208b1802661fcdb2425cffa4f494a68854","impliedFormat":1},{"version":"40ba6c32eb732a09e4446ade5cb6ad0c147f186f9c9dc6878b90b4418ad9f6ea","impliedFormat":1},{"version":"fdd814741843f85c98281522c58f5a646590ba9019fad2efaa95987655e0611b","impliedFormat":1},{"version":"c78aff4fb58b28b8f642d5095fc7eeb79f00e652a67caa19693af1adabb833c9","impliedFormat":1},{"version":"f80a08ced8818dc99359c0acd5b3f12762e1ce53758007759b0d4e503cbf4a5e","impliedFormat":1},{"version":"37935fa7564bcc6e0bc845b766a24391098d26f7c8245d6e8ab37bc016816e94","impliedFormat":1},{"version":"68add36d9632bc096d7245d24d6b0b8ad5f125183016102a3dad4c9c2438ccb0","impliedFormat":1},{"version":"3a819c2928ee06bbcc84e2797fd3558ae2ebb7e0ed8d87f71732fb2e2acc87b4","impliedFormat":1},{"version":"0f8a263f4c8595c8a07de52e3f3927640c44386c1aa2984de9eae50d75e613b2","impliedFormat":1},{"version":"e0bfe601a9fdf6defe94ed62dc60ac71597566001a1f86e705c95e431a9c816d","impliedFormat":1},{"version":"e0bfe601a9fdf6defe94ed62dc60ac71597566001a1f86e705c95e431a9c816d","impliedFormat":1},{"version":"e0bfe601a9fdf6defe94ed62dc60ac71597566001a1f86e705c95e431a9c816d","impliedFormat":1},{"version":"e0bfe601a9fdf6defe94ed62dc60ac71597566001a1f86e705c95e431a9c816d","impliedFormat":1},{"version":"e0bfe601a9fdf6defe94ed62dc60ac71597566001a1f86e705c95e431a9c816d","impliedFormat":1},{"version":"e0bfe601a9fdf6defe94ed62dc60ac71597566001a1f86e705c95e431a9c816d","impliedFormat":1},{"version":"e0bfe601a9fdf6defe94ed62dc60ac71597566001a1f86e705c95e431a9c816d","impliedFormat":1},{"version":"e0bfe601a9fdf6defe94ed62dc60ac71597566001a1f86e705c95e431a9c816d","impliedFormat":1},{"version":"e0bfe601a9fdf6defe94ed62dc60ac71597566001a1f86e705c95e431a9c816d","impliedFormat":1},{"version":"e0bfe601a9fdf6defe94ed62dc60ac71597566001a1f86e705c95e431a9c816d","impliedFormat":1},{"version":"e0bfe601a9fdf6defe94ed62dc60ac71597566001a1f86e705c95e431a9c816d","impliedFormat":1},{"version":"e0bfe601a9fdf6defe94ed62dc60ac71597566001a1f86e705c95e431a9c816d","impliedFormat":1},{"version":"e0bfe601a9fdf6defe94ed62dc60ac71597566001a1f86e705c95e431a9c816d","impliedFormat":1},{"version":"e0bfe601a9fdf6defe94ed62dc60ac71597566001a1f86e705c95e431a9c816d","impliedFormat":1},{"version":"e0bfe601a9fdf6defe94ed62dc60ac71597566001a1f86e705c95e431a9c816d","impliedFormat":1},{"version":"e0bfe601a9fdf6defe94ed62dc60ac71597566001a1f86e705c95e431a9c816d","impliedFormat":1},{"version":"e0bfe601a9fdf6defe94ed62dc60ac71597566001a1f86e705c95e431a9c816d","impliedFormat":1},{"version":"e0bfe601a9fdf6defe94ed62dc60ac71597566001a1f86e705c95e431a9c816d","impliedFormat":1},{"version":"e0bfe601a9fdf6defe94ed62dc60ac71597566001a1f86e705c95e431a9c816d","impliedFormat":1},{"version":"e0bfe601a9fdf6defe94ed62dc60ac71597566001a1f86e705c95e431a9c816d","impliedFormat":1},{"version":"e0bfe601a9fdf6defe94ed62dc60ac71597566001a1f86e705c95e431a9c816d","impliedFormat":1},{"version":"e0bfe601a9fdf6defe94ed62dc60ac71597566001a1f86e705c95e431a9c816d","impliedFormat":1},{"version":"e0bfe601a9fdf6defe94ed62dc60ac71597566001a1f86e705c95e431a9c816d","impliedFormat":1},{"version":"e0bfe601a9fdf6defe94ed62dc60ac71597566001a1f86e705c95e431a9c816d","impliedFormat":1},{"version":"e0bfe601a9fdf6defe94ed62dc60ac71597566001a1f86e705c95e431a9c816d","impliedFormat":1},{"version":"e0bfe601a9fdf6defe94ed62dc60ac71597566001a1f86e705c95e431a9c816d","impliedFormat":1},{"version":"e0bfe601a9fdf6defe94ed62dc60ac71597566001a1f86e705c95e431a9c816d","impliedFormat":1},{"version":"e0bfe601a9fdf6defe94ed62dc60ac71597566001a1f86e705c95e431a9c816d","impliedFormat":1},{"version":"e0bfe601a9fdf6defe94ed62dc60ac71597566001a1f86e705c95e431a9c816d","impliedFormat":1},{"version":"e0bfe601a9fdf6defe94ed62dc60ac71597566001a1f86e705c95e431a9c816d","impliedFormat":1},{"version":"e0bfe601a9fdf6defe94ed62dc60ac71597566001a1f86e705c95e431a9c816d","impliedFormat":1},{"version":"e0bfe601a9fdf6defe94ed62dc60ac71597566001a1f86e705c95e431a9c816d","impliedFormat":1},{"version":"e0bfe601a9fdf6defe94ed62dc60ac71597566001a1f86e705c95e431a9c816d","impliedFormat":1},{"version":"e0bfe601a9fdf6defe94ed62dc60ac71597566001a1f86e705c95e431a9c816d","impliedFormat":1},{"version":"e0bfe601a9fdf6defe94ed62dc60ac71597566001a1f86e705c95e431a9c816d","impliedFormat":1},{"version":"e0bfe601a9fdf6defe94ed62dc60ac71597566001a1f86e705c95e431a9c816d","impliedFormat":1},{"version":"e0bfe601a9fdf6defe94ed62dc60ac71597566001a1f86e705c95e431a9c816d","impliedFormat":1},{"version":"e0bfe601a9fdf6defe94ed62dc60ac71597566001a1f86e705c95e431a9c816d","impliedFormat":1},{"version":"e0bfe601a9fdf6defe94ed62dc60ac71597566001a1f86e705c95e431a9c816d","impliedFormat":1},{"version":"e0bfe601a9fdf6defe94ed62dc60ac71597566001a1f86e705c95e431a9c816d","impliedFormat":1},{"version":"e0bfe601a9fdf6defe94ed62dc60ac71597566001a1f86e705c95e431a9c816d","impliedFormat":1},{"version":"e0bfe601a9fdf6defe94ed62dc60ac71597566001a1f86e705c95e431a9c816d","impliedFormat":1},{"version":"e0bfe601a9fdf6defe94ed62dc60ac71597566001a1f86e705c95e431a9c816d","impliedFormat":1},{"version":"e0bfe601a9fdf6defe94ed62dc60ac71597566001a1f86e705c95e431a9c816d","impliedFormat":1},{"version":"e0bfe601a9fdf6defe94ed62dc60ac71597566001a1f86e705c95e431a9c816d","impliedFormat":1},{"version":"e0bfe601a9fdf6defe94ed62dc60ac71597566001a1f86e705c95e431a9c816d","impliedFormat":1},{"version":"e0bfe601a9fdf6defe94ed62dc60ac71597566001a1f86e705c95e431a9c816d","impliedFormat":1},{"version":"e0bfe601a9fdf6defe94ed62dc60ac71597566001a1f86e705c95e431a9c816d","impliedFormat":1},{"version":"e0bfe601a9fdf6defe94ed62dc60ac71597566001a1f86e705c95e431a9c816d","impliedFormat":1},{"version":"e0bfe601a9fdf6defe94ed62dc60ac71597566001a1f86e705c95e431a9c816d","impliedFormat":1},{"version":"e0bfe601a9fdf6defe94ed62dc60ac71597566001a1f86e705c95e431a9c816d","impliedFormat":1},{"version":"e0bfe601a9fdf6defe94ed62dc60ac71597566001a1f86e705c95e431a9c816d","impliedFormat":1},{"version":"346fffde7c32da87c2196eb7494422449dc2ca82d3b4e6bf55be1d1a33ffc2b0","impliedFormat":1},{"version":"add0ce7b77ba5b308492fa68f77f24d1ed1d9148534bdf05ac17c30763fc1a79","impliedFormat":1},{"version":"8b5875e4958528042103fdd775e106a7f76bafc29709f0690df9a7d2241d52a7","impliedFormat":1},{"version":"2f67911e4bf4e0717dc2ded248ce2d5e4398d945ee13889a6852c1233ea41508","impliedFormat":1},{"version":"d8430c275b0f59417ea8e173cfb888a4477b430ec35b595bf734f3ec7a7d729f","impliedFormat":1},{"version":"69364df1c776372d7df1fb46a6cb3a6bf7f55e700f533a104e3f9d70a32bec18","impliedFormat":1},{"version":"6042774c61ece4ba77b3bf375f15942eb054675b7957882a00c22c0e4fe5865c","impliedFormat":1},{"version":"5a3bd57ed7a9d9afef74c75f77fce79ba3c786401af9810cdf45907c4e93f30e","impliedFormat":1},{"version":"aef26cf95593c8ace1c62c4724f9afac77bdfa756fb8a00613cd152117cb2f43","impliedFormat":1},{"version":"30db853bb2e60170ba11e39ab48bacecb32d06d4def89eedf17e58ebab762a65","impliedFormat":1},{"version":"e27451b24234dfed45f6cf22112a04955183a99c42a2691fb4936d63cfe42761","impliedFormat":1},{"version":"2316301dd223d31962d917999acf8e543e0119c5d24ec984c9f22cb23247160c","impliedFormat":1},{"version":"58d65a2803c3b6629b0e18c8bf1bc883a686fcf0333230dd0151ab6e85b74307","impliedFormat":1},{"version":"e818471014c77c103330aee11f00a7a00b37b35500b53ea6f337aefacd6174c9","impliedFormat":1},{"version":"268fd6d9f2e807a39a6c5aa654b00f949feb63d3faa7dd0f9bba7dde9172159c","impliedFormat":1},{"version":"29f823cbe0166e10e7176a94afe609a24b9e5af3858628c541ff8ce1727023cd","impliedFormat":1},"0e1c27da1e8fe86c1b809eecee3b34acf516759ae71c4dc41c384920893841ce","17c91b6f07afb9a7497be3117d94e4d4c1a43a265061a2e0e757fa730f5e6183","8523439b6c08f4df9b73724b46ca88b1e541d606414d3447ca5d5324f9455699",{"version":"56208c500dcb5f42be7e18e8cb578f257a1a89b94b3280c506818fed06391805","impliedFormat":1},{"version":"0c94c2e497e1b9bcfda66aea239d5d36cd980d12a6d9d59e66f4be1fa3da5d5a","impliedFormat":1},{"version":"eb9271b3c585ea9dc7b19b906a921bf93f30f22330408ffec6df6a22057f3296","impliedFormat":1},{"version":"aa4a927d0c7239dff845a64e676c71aeed2bbda89a7fb486baab22eb7688ba1d","impliedFormat":1},{"version":"340a990742a00862049b378aaa482b5bb8323d443c799dded51ce711f4f8eb51","impliedFormat":1},{"version":"89eeeebbc612a079c6e7ebe0bde08e06fbc46cfeaebf6157ea3051ed55967b10","impliedFormat":1},{"version":"4c72f66622e266b542fb097f4d1fe88eb858b88b98414a13ef3dd901109e03a1","impliedFormat":1},{"version":"23a933d83f3a8d595b35f3827c5e68239fb4f6eb44e96389269d183fe7ff09ba","impliedFormat":1},{"version":"2acad3ae616a9fb5a8c3d4d7bb5edb11d1d0102372ee939e7fc64359fec4046e","impliedFormat":1},{"version":"c812eabb7d2e13c8e72e216208448f92341a4094dd107cbb0bdb2cb23d1a83e7","impliedFormat":1},{"version":"f734b58ea162765ff4d4a36f671ee06da898921e985a2064510f4925ec1ed062","affectsGlobalScope":true,"impliedFormat":1},{"version":"d39910d4696fac89053561bd0728b83953e80be743b169352701fd3bbe5b1834","impliedFormat":1},{"version":"37f96daaddc2dd96712b2e86f3901f477ac01a5c2539b1bc07fd609d62039ee1","impliedFormat":1},{"version":"9c5c84c449a3d74e417343410ba9f1bd8bfeb32abd16945a1b3d0592ded31bc8","impliedFormat":1},{"version":"a7f09d2aaf994dbfd872eda4f2411d619217b04dbe0916202304e7a3d4b0f5f8","impliedFormat":1},{"version":"86ac756569f83cf0571646c916b546634652e92a775e964304912ecafa81dc42","impliedFormat":1},{"version":"a7f23fecdccf1504dae27c359db676d0a1fbaaeb400b55959078924e4c3a4992","impliedFormat":1},{"version":"bee66a62aa1da254412bb2c3c8c1a0dd12efea0722d35cc6ea7b5fdaa6778fd1","impliedFormat":1},{"version":"05d80364872e31465f8a1eaf2697e4fc418f78aa336f4cea68620a23f1379f6f","impliedFormat":1},{"version":"7345ba3b9eb2182d8cdc4c961b62847c3c9918985179ddefd5ca58a80d8b9e6a","impliedFormat":1},{"version":"81c4a0e6de3d5674ec3a721e04b3eb3244180bda86a22c4185ecac0e3f051cd8","impliedFormat":1},{"version":"39975a01d837394bcac2559639e88ecdc4cfd22433327b46ea6f78eb2c584813","impliedFormat":1},{"version":"7261cabedede09ebfd50e135af40be34f76fb9dbc617e129eaec21b00161ae86","impliedFormat":1},{"version":"ea554794a0d4136c5c6ea8f59ae894c3c0848b17848468a63ed5d3a307e148ae","impliedFormat":1},{"version":"2c378d9368abcd2eba8c29b294d40909845f68557bc0b38117e4f04fc56e5f9c","impliedFormat":1},{"version":"9b048390bcffe88c023a4cd742a720b41d4cd7df83bc9270e6f2339bf38de278","affectsGlobalScope":true,"impliedFormat":1},{"version":"c60b14c297cc569c648ddaea70bc1540903b7f4da416edd46687e88a543515a1","impliedFormat":1},{"version":"acfa00e5599216bcb8c9f3095e5fec4aeddfcc65aabe0eac7e8dbc51e33691c9","impliedFormat":1},{"version":"922d8f0f46dbe9fb80def96f7bcd9d5c1a6c0022d71023afa9eb7b45189d61f2","impliedFormat":1},{"version":"90588fb5ef85f4a8a4234e8062eb97bd3c8114dfb86a0c67f62685969222da8b","impliedFormat":1},{"version":"6ce50ada4bc9d2ad69927dce35cead36da337a618de0a2daaaeeafe38c692597","impliedFormat":1},{"version":"13b8d0a9b0493191f15d11a5452e7c523f811583a983852c1c8539ab2cfdae7c","impliedFormat":1},{"version":"8932771f941e3f8f153a950c65707d0611f30f577256aa59d4b92eda1c3d8f32","impliedFormat":1},{"version":"df6251bd4b5fad52759bfe96e8ab8f2ce625d0b6739b825209b263729a9c321e","impliedFormat":1},{"version":"846068dbe466864be6e2cae9993a4e3ac492a5cb05a36d5ce36e98690fde41f4","impliedFormat":1},{"version":"94c8c60f751015c8f38923e0d1ae32dd4780b572660123fa087b0cf9884a68a8","impliedFormat":1},{"version":"db8747c785df161ef65237bac36a7716168e5ebf18976ab16fd2fff69cf9c6ce","impliedFormat":1},{"version":"3085abdf921a6d225ad037c89eb2ba26a4c3b2c262f842dd3061949d1969b784","impliedFormat":1},{"version":"8e8f7b36675be31c4e9538529c30a552538c42ff866ba59fe70f23ba18479c5a","impliedFormat":1},{"version":"f4f7fbf0e5bf2097ddee2c998cca04b063f6f9cdcb255e728c0e85967119f9e5","impliedFormat":1},{"version":"c5b47653a15ec7c0bde956e77e5ca103ddc180d40eb4b311e4a024ef7c668fb0","impliedFormat":1},{"version":"223709d7c096b4e2bb00390775e43481426c370ac8e270de7e4c36d355fc8bc9","impliedFormat":1},{"version":"0528a80462b04f2f2ad8bee604fe9db235db6a359d1208f370a236e23fc0b1e0","impliedFormat":1},{"version":"17fb3716df78592be07500e9a90bd8c9424dd70c6201226886a8e71b9d2af396","impliedFormat":1},{"version":"82ef7d775e89b200380d8a14dc6af6d985a45868478773d98850ea2449f1be56","impliedFormat":1},{"version":"b86720947f763bbb869c2b183f8e58bca9fa089ed8f9c5a1574b2bea18cfbc02","impliedFormat":1},{"version":"fb7e20b94d23d989fa7c7d20fccebef31c1ef2d3d9ca179cadba6516e4e918ad","impliedFormat":1},{"version":"8326f735a1f0d2b4ad20539cda4e0d2e7c5fc0b534e3c0d503d5ed20a5711009","impliedFormat":1},{"version":"8d720cd4ee809af1d81f4ce88f02168568d5fded574d89875afd8fe7afd9549e","impliedFormat":1},{"version":"df87c2628c5567fd71dc0b765c845b0cbfef61e7c2e56961ac527bfb615ea639","impliedFormat":1},{"version":"659a83f1dd901de4198c9c2aa70e4a46a9bd0c41ce8a42ee26f2dbff5e86b1f3","impliedFormat":1},{"version":"1db5c2491eebd894eb9be03408601cddfe1b08357d021aeb86c3fb6c329a7843","impliedFormat":1},{"version":"224f85b48786de61fb0b018fbea89620ebec6289179daa78ed33c0f83014fc75","impliedFormat":1},{"version":"05fbfcb5c5c247a8b8a1d97dd8557c78ead2fff524f0b6380b4ac9d3e35249fb","impliedFormat":1},{"version":"322f70408b4e1f550ecc411869707764d8b28da3608e4422587630b366daf9de","impliedFormat":1},{"version":"acb93abc527fa52eb2adc5602a7c3c0949861f8e4317a187bb5c3372f872eff4","impliedFormat":1},{"version":"c4ef9e9e0fcb14b52c97ce847fb26a446b7d668d9db98a7de915a22c46f44c37","impliedFormat":1},{"version":"0e447b14e81b5b3e5d83cbea58b734850f78fb883f810e46d3dedba1a5124658","impliedFormat":1},{"version":"045f36d3a830b5ae1b7586492e1a2368d0e4b4209fa656f529fd6f6bb9ac7ced","impliedFormat":1},{"version":"929939785efdef0b6781b7d3a7098238ea3af41be010f18d6627fd061b6c9edf","impliedFormat":1},{"version":"fca68ac3b92725dbf3dac3f9fbc80775b66d2a9c642e75595a4a11a2095b3c9a","impliedFormat":1},{"version":"245d13141d7f9ec6edd36b14844b247e0680950c1c3289774d431cbbd47e714e","impliedFormat":1},{"version":"4326dc453ff5bf36ad778e93b7021cdd9abcfc4efe75a5c04032324f404af558","impliedFormat":1},{"version":"27b47fbd2f2d0d3cd44b8c7231c800f8528949cc56f421093e2b829d6976f173","impliedFormat":1},{"version":"0795a213434963328e8b60e65a9d03a88efc138ae171bbcca39d9000c040e7a4","impliedFormat":1},{"version":"fc745bebefc96e2a518a2d559af6850626cada22a75f794fd40a17aae11e2d54","impliedFormat":1},{"version":"2b0fe9ba00d0d593fb475d4204214a0f604ad8a56f22a5f05c378b52205ef36b","impliedFormat":1},{"version":"3d94a259051acf8acd2108cee57ad58fee7f7b278de76a7a5746f0656eecbff6","impliedFormat":1},{"version":"46097d076be332463ea64865c41d232865614cf358a11af75095dd9cef2871cc","impliedFormat":1},{"version":"6e18a70a7c64e6fe578a8f3ecc1dd562cd0bf6843bbf8e65fde37cf63b9a8ea8","impliedFormat":1},{"version":"3f3526aea8d29f0c53f8fb99201c770c87c357b5e87349aca8494bfd0c145c26","impliedFormat":1},{"version":"6ee92d844e5a1c0eb562d110676a3a17f00d2cd2ea2aaaff0a98d7881b9a4041","impliedFormat":1},{"version":"b9dc36d1f7c5c2350feafb55c090127104e59b7d2a20729b286dab00d70e283d","impliedFormat":1},{"version":"45d3f1d53fa99783a5e3c29debb065d6060d0db650a6a1055308a8619bd6b263","impliedFormat":1},{"version":"a14febaf38fd75a88620a0808732cf9841afc403da2dc3de7a6fc9a49d36bdbc","impliedFormat":1},{"version":"6052522a593f094cfee0e99c76312a229cf2d49ac2e75095af83813ec9f4b109","impliedFormat":1},{"version":"a0ceb6ce93981581494bae078b971b17e36b67502a36a056966940377517091d","impliedFormat":1},{"version":"a63ce903dd08c662702e33700a3d28ca66ed21ac0591e1dbf4a0b309ae80e690","impliedFormat":1},{"version":"2b63d2725550866e0f2b56b2394ce001ebf1145cb4b04dc9daa29d73867b878c","impliedFormat":1},{"version":"e885933b92f26fa3204403999eddc61651cd3109faf8bffa4f6b6e558b0ab2fa","impliedFormat":1},{"version":"bd834465d4395ac3d8d55e94bf2a39c1f5e9be719c99340957b3b6a3a85ec66a","impliedFormat":1},{"version":"fca1059bad0f439021325957b33c933bca31475e4a3a36dda02140f47ffaf8ed","impliedFormat":1},{"version":"6e2d2b63c278fd1c8dd54da2328622c964f50afa62978ed1a73ccd85e99a4fc7","impliedFormat":1},{"version":"e151e41c82004cf09b7ea863f591348c9035e0f7a69d4189cbac89cc9611b89d","impliedFormat":1},{"version":"0778cfe0d671f153a9d30655b81d5721dc7af6ebe4b654c57417b7cba3649b1c","impliedFormat":1},{"version":"b83ffe71adbac91c5596133251e5ec0c9e6664017ee5b776841effe93de8f466","impliedFormat":1},{"version":"61ecf051972c69e7c992bab9cf74c511ecba51b273c4e1590574d97a542bd4ea","impliedFormat":1},{"version":"068f5afbae92a20a5fcd9cfce76f7b90de2c59a952396b5da225b61f95a1d60a","impliedFormat":1},{"version":"bdf5e07a22e661de2c7115e8364b98ef399c24c9fe62035dc1ac945a9dd3372a","impliedFormat":1},{"version":"4e024e2530feda4719448af6bdd0c0c7cfa28d1a4887900f4886bec70cd48fea","impliedFormat":1},{"version":"99c88ea4f93e883d10c04961dbf37c403c4f3c8444948b86effec0bf52176d0e","impliedFormat":1},{"version":"e88f3729fcc3d38d2a1b3cdcbd773d13d72ea3bdf4d0c0c784818e3bfbe7998d","impliedFormat":1},{"version":"f25b1264b694a647593b0a9a044a267098aaf249d646981a7f0503b8bb185352","impliedFormat":1},{"version":"964d0862660f8e46675c83793f42ab2af336f3d6106dee966a4053d5dc433063","impliedFormat":1},{"version":"292ad4203c181f33beb9eb8fe7c6aaae29f62163793278a7ffc2fcc0d0dbed19","impliedFormat":1},{"version":"aa8e5ac3f73eede931d5da74ef1797c174b00854ac701ead5c4a7d6ce4a49029","impliedFormat":1},{"version":"f1a4ca3688d951daa2d7740da5a0827fa34d4a7709eed7b8225215986ee87108","impliedFormat":1},{"version":"08e159b5ef9d14bdd329457c5cbe181e84f13c4ff2546a24b9eb9129b0c71c46","impliedFormat":1},{"version":"f8453a3fe0fe49ab718357120bec2b8205e15eb91ff62eada60a4780458fa91e","impliedFormat":1},{"version":"06f186bb9a6408ef8563dbf17d53cbe23e68422518b49b96afac732844ddbaa1","impliedFormat":1},{"version":"525f9c06245b5b43b1237cfd757396fd7fd8090e5d6a4ded758c7ce17a04bf42","impliedFormat":1},{"version":"04bc74b8fa987f140989e9f4d6dc37f04a307417af3e0a3767baa1eef4964e10","impliedFormat":1},{"version":"6a9d3aa58228faa62ec3d9e305f472a24441f22a8d028234577beb592ec295b2","impliedFormat":1},{"version":"683e2d454f64394931d233740b762dabc379e3ce5c4c4ad4747cdbd6d5fd8e8d","impliedFormat":1},{"version":"18594ddc7900f3e477645819bce4d824989ad296e3d70bdcdce13cabc5d97335","impliedFormat":1},{"version":"9376cce4d849f1d6ad2cb0048807c77cfeb78cee6e29b61dcfe74c7ab2980e18","impliedFormat":1},{"version":"2698935791615907eb632186119dfc307363d6a163f26017084009e44ea261f2","impliedFormat":1},{"version":"4edfc4848068bf58016856dfeb27341c15679884575e1a501e2389a1fea5c579","impliedFormat":1},{"version":"0c3d7a094ef401b3c36c8e3d88382a7e7a8b1e4f702769eba861d03db559876b","impliedFormat":1},{"version":"d3c3280f081f28e846239d27c2f77a41417e6a19f39267d20a282fd07ef36b96","impliedFormat":1},{"version":"7e3a4800683a39375bc99f0d53b21328b0a0377ab7cbb732c564ca7ca04d9b37","impliedFormat":1},{"version":"c777b498a93261d6caa5dbd1187090b79f0263a03526c64ea4f844a679e8299e","impliedFormat":1},{"version":"b4677e9d8802a82455a0f03a211b85f5d4b04cfbc89fc9aa691695b8e70df326","impliedFormat":1},{"version":"7cb0d946957daea11f78a31b85de435e00bcd8964eba66d3e8056ba9d14b9c55","impliedFormat":1},{"version":"b3e441cdb9d9e55e6e120052fe8bf2a8b5e5a46287f21d5bc39561594574e1a9","impliedFormat":1},{"version":"0870e8eb0527c044e844a1d83127f020aa7f79048218a62b2875e818355f8cb2","impliedFormat":1},{"version":"6b7446f89f9e5d47835117416e6d7656bac2bf700513d330254ae979260ce99f","impliedFormat":1},{"version":"9750752db342b88df1b860958a20fac9fd6a507f67c5cfb6bd5cfa8759338b1e","impliedFormat":1},{"version":"946de511c5e04659d9dfaf5ef83770122846d26d3ffe30e636d3339482bbf35a","impliedFormat":1},{"version":"fbcc201a8fc377a92714567491e3f81e204750b612d51a1720af452f1a254760","impliedFormat":1},{"version":"6dd704b0ba0131eb9e707aeedc39be6a224b4669544e518217a75eb7f5dd65c2","impliedFormat":1},{"version":"6effa89f483e5c83c0e0063df5f1d8b006d9d0f1de7eed2233886642424dc8fb","impliedFormat":1},{"version":"84a8c844f9562da8994c07b44dd2777178a147e06020c62a7f6e349e695e7149","impliedFormat":1},{"version":"d43130c35762a80da2299f8b59a4321b6e64acfb0b11a36183379b4c7b83314b","impliedFormat":1},{"version":"6bf44b890824799af8e20c0387ffa987e890fac5c5954a3a7352351eefe55d5d","impliedFormat":1},{"version":"892b19153694b7a3c9a69bcedb54e1c8ad3b9fa370076db4d3522838afd2cd60","impliedFormat":1},{"version":"5461fca70947a4d8fa272d3dda4c729317cec825141313352adf33bc94de142a","impliedFormat":1},{"version":"f83afa274e0f11860c6609198ecca220f5df60690923b990ca06cae21771016e","impliedFormat":1},{"version":"af31f37264ea5d5349eec50786ceca75c572ed3be91bdd7cb428fdd8cd14b17c","impliedFormat":1},{"version":"85e4673ec8507aef18afd4a9acfae0294bdfaac29458ede0b8b56f5a63738486","impliedFormat":1},{"version":"40683566071340b03c74d0a4ffa84d49fedb181a691ce04c97e11b231a7deee4","impliedFormat":1},{"version":"81c8ab81daa2286241ad27468d6fc7ad3ecc62da04b18b77ce9b9b437f6b0863","impliedFormat":1},{"version":"f158721f7427976b5510660c8e53389d5033c915496c028558c66caaf3d1db1c","impliedFormat":1},{"version":"8e56db8febfe127a9142435940c9a5a1ad17ddb2b2a6d8e9e8984785a76db1fd","impliedFormat":1},{"version":"6113c2f172a875db117357f0aa35aa7c1b6316516e813977ef98dc3b4b8baf2a","impliedFormat":1},{"version":"f25c9802b1316afbf667dd8fa6db4ed23aa5e7acc076a1054ca45d7bc9c8e811","impliedFormat":1},{"version":"e99285f74c22ad823c0b9fac55316b84144e15eb91830034badd9eb0fafe71bf","impliedFormat":1},"d610ce6999b73a8e1439e9e35cd2856d4161edd81eb3388fe219035a14cbcb08","37495a97141f4760dc1930fb386731c89129ac8344f16906c93277261616151d","69e1d2a1a54be6931c8d6e1db085af3427374631b621fd72b6c16abe6462b71b","2fe739e07518d6fd344e35710cfad76516d8c1ad00c5ff5dce1e2e8e8932e94e","63df3c0b6827c699b3825b0423d5a66d8fc99ddb55aee0636f65390bf7fac7c8",{"version":"bc03c3c352f689e38c0ddd50c39b1e65d59273991bfc8858a9e3c0ebb79c023b","impliedFormat":1},"8ab14935d8c37190c62b811f125cfc2a1eeb51498f3accec3d4bb93fc6b35d66"],"root":[116,[331,335],371,372,374,[459,461],[599,603],605],"options":{"allowJs":true,"esModuleInterop":true,"jsx":1,"module":99,"skipLibCheck":true,"strict":true,"target":1},"referencedMap":[[116,1],[335,1],[333,2],[332,2],[334,2],[327,3],[477,4],[476,1],[473,1],[97,1],[232,5],[231,6],[486,1],[463,7],[487,8],[462,1],[336,1],[236,9],[241,10],[237,1],[238,1],[234,1],[235,1],[604,11],[375,1],[377,12],[233,13],[240,14],[239,15],[329,16],[328,1],[83,1],[376,1],[592,1],[242,17],[343,1],[323,1],[325,18],[324,1],[322,1],[280,19],[282,20],[283,21],[281,22],[290,23],[306,24],[305,25],[303,26],[316,27],[284,1],[319,28],[294,1],[307,1],[311,29],[310,30],[312,27],[313,31],[317,1],[304,32],[293,33],[300,34],[318,35],[298,36],[291,1],[292,37],[301,25],[320,38],[309,39],[308,40],[299,41],[302,42],[286,43],[285,1],[296,44],[297,45],[295,25],[321,46],[287,1],[314,1],[315,47],[289,48],[288,49],[517,1],[94,1],[363,1],[365,50],[364,1],[378,11],[84,51],[85,52],[114,53],[86,54],[87,55],[88,56],[89,57],[90,58],[91,59],[92,60],[93,61],[115,62],[96,63],[110,64],[111,65],[109,1],[95,66],[98,67],[99,68],[100,69],[101,70],[102,71],[103,72],[104,73],[105,74],[113,75],[106,76],[107,77],[108,78],[112,79],[326,80],[360,81],[358,82],[359,83],[347,84],[348,82],[355,85],[346,86],[351,87],[361,1],[352,88],[357,89],[362,90],[345,91],[353,92],[354,93],[349,94],[356,81],[350,95],[503,1],[501,96],[505,97],[572,98],[567,99],[470,100],[538,101],[531,102],[588,103],[468,104],[537,105],[526,106],[571,107],[568,108],[520,109],[530,110],[573,111],[574,111],[575,112],[583,113],[577,113],[585,113],[589,113],[576,113],[578,113],[581,113],[584,113],[580,114],[582,113],[586,115],[579,116],[480,117],[552,11],[549,118],[553,11],[491,113],[481,113],[544,119],[469,120],[490,121],[494,122],[551,113],[466,11],[550,123],[548,11],[547,113],[482,11],[594,124],[562,116],[542,125],[598,126],[560,1],[558,1],[563,127],[561,128],[557,129],[559,130],[564,131],[566,132],[556,11],[489,133],[465,113],[555,113],[504,134],[554,11],[529,133],[587,113],[522,135],[478,136],[483,137],[532,138],[534,135],[513,139],[516,135],[495,140],[515,141],[524,142],[525,143],[521,144],[535,145],[523,146],[500,147],[543,148],[539,149],[540,150],[536,151],[514,152],[502,153],[507,154],[484,155],[511,156],[512,157],[508,158],[485,159],[496,160],[533,143],[479,161],[541,1],[506,162],[499,163],[527,1],[596,164],[597,165],[569,1],[595,166],[590,1],[518,1],[492,1],[565,167],[519,1],[471,166],[593,168],[498,169],[528,170],[497,171],[570,172],[509,1],[545,1],[546,173],[493,1],[510,1],[591,1],[467,11],[475,174],[472,1],[474,1],[337,175],[344,1],[258,176],[268,177],[257,176],[278,178],[249,179],[248,180],[277,181],[271,182],[276,183],[251,184],[265,185],[250,186],[274,187],[246,188],[245,181],[275,189],[247,190],[252,191],[253,1],[256,191],[243,1],[279,192],[269,193],[260,194],[261,195],[263,196],[259,197],[262,198],[272,181],[254,199],[255,200],[264,201],[244,202],[267,193],[266,191],[270,1],[273,203],[464,204],[488,205],[370,206],[342,207],[341,208],[339,208],[338,1],[340,209],[368,1],[367,1],[366,210],[369,211],[458,212],[452,213],[456,214],[453,214],[449,213],[457,215],[454,216],[455,214],[450,217],[451,218],[445,219],[386,220],[388,221],[444,1],[387,222],[448,223],[447,224],[446,225],[379,1],[389,220],[390,1],[381,226],[385,227],[380,1],[382,228],[383,229],[384,1],[391,230],[392,230],[393,230],[394,230],[395,230],[396,230],[397,230],[398,230],[399,230],[400,230],[401,230],[402,230],[403,230],[404,230],[406,230],[405,230],[407,230],[408,230],[409,230],[410,230],[411,230],[443,231],[412,230],[413,230],[414,230],[415,230],[416,230],[417,230],[418,230],[419,230],[420,230],[421,230],[422,230],[423,230],[424,230],[426,230],[425,230],[427,230],[428,230],[429,230],[430,230],[431,230],[432,230],[433,230],[434,230],[435,230],[436,230],[437,230],[438,230],[439,230],[442,230],[440,230],[441,230],[371,232],[603,233],[602,234],[459,235],[461,234],[599,236],[600,234],[601,237],[460,234],[605,238],[331,1],[372,239],[373,1],[330,6],[228,9],[229,1],[171,240],[172,240],[173,241],[119,242],[174,243],[175,244],[176,245],[117,1],[177,246],[178,247],[179,248],[180,249],[181,250],[182,251],[183,251],[184,252],[185,253],[186,254],[187,255],[120,1],[118,1],[188,256],[189,257],[190,258],[224,259],[191,49],[192,1],[193,260],[194,261],[195,262],[196,263],[197,264],[198,265],[199,266],[200,267],[201,268],[202,268],[203,269],[204,1],[205,270],[206,271],[208,272],[207,273],[209,274],[210,275],[211,276],[212,277],[213,278],[214,279],[215,280],[216,281],[217,282],[218,283],[219,284],[220,285],[221,286],[121,1],[122,287],[123,1],[124,1],[167,288],[168,289],[169,1],[170,274],[222,290],[223,291],[226,1],[227,1],[225,292],[230,293],[81,1],[82,1],[13,1],[14,1],[16,1],[15,1],[2,1],[17,1],[18,1],[19,1],[20,1],[21,1],[22,1],[23,1],[24,1],[3,1],[25,1],[26,1],[4,1],[27,1],[31,1],[28,1],[29,1],[30,1],[32,1],[33,1],[34,1],[5,1],[35,1],[36,1],[37,1],[38,1],[6,1],[42,1],[39,1],[40,1],[41,1],[43,1],[7,1],[44,1],[49,1],[50,1],[45,1],[46,1],[47,1],[48,1],[8,1],[54,1],[51,1],[52,1],[53,1],[55,1],[9,1],[56,1],[57,1],[58,1],[60,1],[59,1],[61,1],[62,1],[10,1],[63,1],[64,1],[65,1],[11,1],[66,1],[67,1],[68,1],[69,1],[70,1],[1,1],[71,1],[72,1],[12,1],[76,1],[74,1],[79,1],[78,1],[73,1],[77,1],[75,1],[80,1],[143,294],[155,295],[140,296],[156,202],[165,297],[131,298],[132,299],[130,180],[164,181],[159,300],[163,301],[134,302],[152,303],[133,304],[162,305],[128,306],[129,300],[135,307],[136,1],[142,308],[139,307],[126,309],[166,310],[157,311],[146,312],[145,307],[147,313],[150,314],[144,315],[148,316],[160,181],[137,317],[138,318],[151,319],[127,202],[154,320],[153,307],[141,318],[149,321],[158,1],[125,1],[161,322],[374,323]],"semanticDiagnosticsPerFile":[[372,[{"start":24,"length":19,"code":2307,"category":1,"messageText":{"messageText":"Cannot find module '@tailwindcss/vite' or its corresponding type declarations.","category":1,"code":2307,"next":[{"info":{"moduleReference":"@tailwindcss/vite"}}]}},{"start":63,"length":22,"code":2307,"category":1,"messageText":{"messageText":"Cannot find module '@vitejs/plugin-react' or its corresponding type declarations.","category":1,"code":2307,"next":[{"info":{"moduleReference":"@vitejs/plugin-react"}}]}}]],[605,[{"start":95,"length":11,"messageText":"An import path can only end with a '.tsx' extension when 'allowImportingTsExtensions' is enabled.","category":1,"code":5097}]]],"affectedFilesPendingEmit":[116,335,333,332,334,371,603,602,459,461,599,600,601,460,605,331,372,374],"version":"5.9.3"}
````

## File: graduation-project-main/vercel.json
````json
{
    "version": 2,
    "builds": [
        {
            "src": "dist/server.cjs",
            "use": "@vercel/node"
        },
        {
            "src": "dist/**/*",
            "use": "@vercel/static"
        }
    ],
    "routes": [
        {
            "src": "/(.*)",
            "dest": "dist/server.cjs"
        }
    ]
}
````

## File: graduation-project-main/vite.config.ts
````typescript
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    build: {
      rollupOptions: {
        external: ['react-is'],
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
````
