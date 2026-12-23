"""Run with python3 -B scripts/test_release_tests.py."""
import unittest

from release_tests import keep_checks


class ReleaseChecks(unittest.TestCase):
    def test_comments_and_trailing_commas(self):
        text = '''debug_assert // explain the tap
  (tap(), // no message
  )
debug_assert(ok, "why", // message
)
'''
        changed, n = keep_checks(text)
        self.assertEqual(n, 2)
        self.assertEqual(changed.count("\n"), text.count("\n"))
        self.assertIn('abort("debug_assert")', changed)
        self.assertIn('abort( "why"', changed)
        self.assertEqual(changed.count("tap()"), 1)

    def test_other_names_and_interpolation(self):
        quiet = 'fn debug_assert(x) { x }\nother :: debug_assert(ok)\nobj.debug_assert(no)\n'
        quiet += '// An explanation.\n'
        text = quiet + r'debug_assert(ok, "items: \{words.join(", ")}")'
        changed, n = keep_checks(text)
        self.assertEqual(n, 1)
        self.assertTrue(changed.startswith(quiet))
        self.assertIn(r'"items: \{words.join(", ")}"', changed)

    def test_bad_call(self):
        with self.assertRaisesRegex(ValueError, "case_test.pion:2"):
            keep_checks("\ndebug_assert(a, b, c)", "case_test.pion")

    def test_nested_and_quoted(self):
        quiet = '"debug_assert(false)" // debug_assert(false)\n'
        text = quiet + 'debug_assert(f(1, fn() { debug_assert(ok); true }), "a,b")'
        changed, n = keep_checks(text)
        self.assertEqual(n, 2)
        self.assertTrue(changed.startswith(quiet))
        self.assertIn('abort( "a,b")', changed)
        self.assertIn('if !(ok)', changed)


if __name__ == "__main__":
    unittest.main()
